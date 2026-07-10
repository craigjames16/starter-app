import { NextResponse } from "next/server";

import { getPlanById } from "@/config/billing";
import { getUser } from "@/lib/auth/session";
import { getAppUrl } from "@/lib/env/server";
import { logger } from "@/lib/logger";
import { getStripe, isStripeConfigured } from "@/lib/stripe/client";
import { getOrCreateStripeCustomer } from "@/lib/stripe/customer";

export async function POST() {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe is not configured. Use the mock billing toggle in dev." },
      { status: 503 },
    );
  }

  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const priceId = getPlanById("pro").stripePriceId;
  if (!priceId) {
    return NextResponse.json(
      { error: "STRIPE_PRICE_PRO is not set." },
      { status: 503 },
    );
  }

  try {
    const customerId = await getOrCreateStripeCustomer(user.id, user.email ?? null);
    const appUrl = getAppUrl();

    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      client_reference_id: user.id,
      line_items: [{ price: priceId, quantity: 1 }],
      subscription_data: { metadata: { user_id: user.id } },
      allow_promotion_codes: true,
      success_url: `${appUrl}/billing?checkout=success`,
      cancel_url: `${appUrl}/billing?checkout=cancelled`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Failed to create checkout session." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    logger.error("Checkout session creation failed", {
      message: error instanceof Error ? error.message : "unknown",
    });
    return NextResponse.json(
      { error: "Unable to start checkout right now." },
      { status: 500 },
    );
  }
}
