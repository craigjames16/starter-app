import "server-only";

import type Stripe from "stripe";

import { logger } from "@/lib/logger";
import { createAdminClientOrNull } from "@/lib/supabase/admin";
import type { SubscriptionStatus } from "@/types/supabase";

const KNOWN_STATUSES: SubscriptionStatus[] = [
  "active",
  "trialing",
  "past_due",
  "canceled",
  "incomplete",
  "incomplete_expired",
  "unpaid",
  "paused",
];

function mapStatus(status: Stripe.Subscription.Status): SubscriptionStatus {
  return KNOWN_STATUSES.includes(status as SubscriptionStatus)
    ? (status as SubscriptionStatus)
    : "incomplete";
}

function toIso(timestamp: number | null | undefined): string | null {
  return timestamp ? new Date(timestamp * 1000).toISOString() : null;
}

function customerId(subscription: Stripe.Subscription): string {
  return typeof subscription.customer === "string"
    ? subscription.customer
    : subscription.customer.id;
}

/**
 * The current period end now lives on the subscription item (Stripe API
 * 2026-05-27.dahlia and later), so read it from the first item.
 */
function periodEnd(subscription: Stripe.Subscription): string | null {
  return toIso(subscription.items.data[0]?.current_period_end);
}

async function resolveUserId(
  admin: NonNullable<ReturnType<typeof createAdminClientOrNull>>,
  subscription: Stripe.Subscription,
): Promise<string | null> {
  const metadataUserId = subscription.metadata?.user_id;
  if (metadataUserId) {
    return metadataUserId;
  }

  const { data } = await admin
    .from("billing_customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId(subscription))
    .maybeSingle();

  return data?.user_id ?? null;
}

/**
 * Idempotently upsert a Stripe subscription into the local `subscriptions`
 * table. Safe to call repeatedly for the same subscription (webhook retries).
 */
export async function syncSubscription(
  subscription: Stripe.Subscription,
): Promise<void> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    logger.warn("Skipping subscription sync: Supabase admin client unavailable");
    return;
  }

  const userId = await resolveUserId(admin, subscription);
  if (!userId) {
    logger.warn("Skipping subscription sync: no user mapping", {
      subscription: subscription.id,
    });
    return;
  }

  const priceId = subscription.items.data[0]?.price.id ?? null;

  const { error } = await admin.from("subscriptions").upsert(
    {
      user_id: userId,
      stripe_subscription_id: subscription.id,
      stripe_price_id: priceId,
      status: mapStatus(subscription.status),
      current_period_end: periodEnd(subscription),
      cancel_at_period_end: subscription.cancel_at_period_end,
      trial_end: toIso(subscription.trial_end),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    logger.error("Subscription upsert failed", { code: error.code });
    throw new Error("Failed to sync subscription.");
  }
}

/**
 * Ensure a billing_customers mapping exists for a checkout session. Stripe
 * sends the user id via `client_reference_id` on the session.
 */
export async function syncCheckoutCustomer(
  session: Stripe.Checkout.Session,
): Promise<void> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    return;
  }

  const userId = session.client_reference_id ?? session.metadata?.user_id;
  const customer = session.customer;
  if (!userId || !customer) {
    return;
  }

  const stripeCustomerId = typeof customer === "string" ? customer : customer.id;

  const { error } = await admin
    .from("billing_customers")
    .upsert(
      { user_id: userId, stripe_customer_id: stripeCustomerId },
      { onConflict: "user_id" },
    );

  if (error) {
    logger.error("billing_customers upsert failed", { code: error.code });
  }
}
