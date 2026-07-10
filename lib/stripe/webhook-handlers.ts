import "server-only";

import type Stripe from "stripe";

import { logger } from "@/lib/logger";
import { getStripe } from "@/lib/stripe/client";
import { syncCheckoutCustomer, syncSubscription } from "@/lib/stripe/sync";

/**
 * Events we act on. Other events are acknowledged and ignored so Stripe stops
 * retrying them.
 */
export const HANDLED_EVENTS = [
  "checkout.session.completed",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
] as const;

async function retrieveSubscription(
  subscriptionId: string,
): Promise<Stripe.Subscription> {
  return getStripe().subscriptions.retrieve(subscriptionId);
}

export async function handleStripeEvent(event: Stripe.Event): Promise<void> {
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await syncCheckoutCustomer(session);

      if (session.subscription) {
        const subscriptionId =
          typeof session.subscription === "string"
            ? session.subscription
            : session.subscription.id;
        await syncSubscription(await retrieveSubscription(subscriptionId));
      }
      break;
    }

    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      await syncSubscription(subscription);
      break;
    }

    default: {
      logger.debug("Unhandled Stripe event", { type: event.type });
    }
  }
}
