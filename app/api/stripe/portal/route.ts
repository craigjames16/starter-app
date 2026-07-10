import { NextResponse } from "next/server";

import { getUser } from "@/lib/auth/session";
import { getAppUrl } from "@/lib/env/server";
import { logger } from "@/lib/logger";
import { getStripe, isStripeConfigured } from "@/lib/stripe/client";
import { createAdminClientOrNull } from "@/lib/supabase/admin";

export async function POST() {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe is not configured." },
      { status: 503 },
    );
  }

  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const admin = createAdminClientOrNull();
  if (!admin) {
    return NextResponse.json(
      { error: "Billing is not available." },
      { status: 503 },
    );
  }

  const { data } = await admin
    .from("billing_customers")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!data?.stripe_customer_id) {
    return NextResponse.json(
      { error: "No billing account yet. Upgrade first." },
      { status: 400 },
    );
  }

  try {
    const session = await getStripe().billingPortal.sessions.create({
      customer: data.stripe_customer_id,
      return_url: `${getAppUrl()}/billing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    logger.error("Portal session creation failed", {
      message: error instanceof Error ? error.message : "unknown",
    });
    return NextResponse.json(
      { error: "Unable to open billing portal right now." },
      { status: 500 },
    );
  }
}
