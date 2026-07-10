import "server-only";

import Stripe from "stripe";

import { getServerEnv } from "@/lib/env/server";

let cachedStripe: Stripe | null = null;

export function isStripeConfigured(): boolean {
  return Boolean(getServerEnv().STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  const env = getServerEnv();

  if (!env.STRIPE_SECRET_KEY) {
    throw new Error(
      "Stripe is not configured. Set STRIPE_SECRET_KEY. See docs/setup/04-stripe-setup.md.",
    );
  }

  if (!cachedStripe) {
    cachedStripe = new Stripe(env.STRIPE_SECRET_KEY, {
      typescript: true,
    });
  }

  return cachedStripe;
}

export function getStripeOrNull(): Stripe | null {
  return isStripeConfigured() ? getStripe() : null;
}
