import "server-only";

import { logger } from "@/lib/logger";
import { getStripe } from "@/lib/stripe/client";
import { createAdminClientOrNull } from "@/lib/supabase/admin";

/**
 * Returns the Stripe customer id for a user, creating one (and persisting the
 * mapping in `billing_customers`) if it does not exist yet.
 *
 * Requires the Supabase admin client (SUPABASE_SECRET_KEY) because
 * `billing_customers` is written by the server only.
 */
export async function getOrCreateStripeCustomer(
  userId: string,
  email: string | null,
): Promise<string> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    throw new Error(
      "Billing requires the Supabase admin client. Set SUPABASE_SECRET_KEY. See docs/setup/03-supabase-setup.md.",
    );
  }

  const { data: existing, error: lookupError } = await admin
    .from("billing_customers")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (lookupError) {
    logger.error("billing_customers lookup failed", { code: lookupError.code });
    throw new Error("Unable to load billing customer.");
  }

  if (existing?.stripe_customer_id) {
    return existing.stripe_customer_id;
  }

  const stripe = getStripe();
  const customer = await stripe.customers.create({
    email: email ?? undefined,
    metadata: { user_id: userId },
  });

  const { error: insertError } = await admin
    .from("billing_customers")
    .insert({ user_id: userId, stripe_customer_id: customer.id });

  if (insertError) {
    logger.error("billing_customers insert failed", { code: insertError.code });
    throw new Error("Unable to persist billing customer.");
  }

  return customer.id;
}
