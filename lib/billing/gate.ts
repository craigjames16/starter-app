import "server-only";

import { getUser } from "@/lib/auth/session";
import {
  entitlementHasFeature,
  resolveEntitlement,
  FREE_ENTITLEMENT,
  type Entitlement,
  type FeatureId,
} from "@/lib/billing/entitlements";
import { getMockPlan } from "@/lib/billing/mock";
import { getSubscriptionForUser } from "@/lib/billing/subscription";
import { isStripeConfigured } from "@/lib/stripe/client";

/**
 * Resolve the current user's entitlement. In live mode this reads the
 * subscription record (kept in sync by Stripe webhooks). In mock mode it reads
 * the dev plan cookie so paid features are exercisable without Stripe.
 */
export async function getUserEntitlement(): Promise<Entitlement> {
  if (!isStripeConfigured()) {
    const plan = await getMockPlan();
    return plan === "pro"
      ? { plan: "pro", status: "active", hasPaidAccess: true, mock: true }
      : { ...FREE_ENTITLEMENT, mock: true };
  }

  const user = await getUser();
  if (!user) {
    return FREE_ENTITLEMENT;
  }

  const subscription = await getSubscriptionForUser(user.id);
  return resolveEntitlement(subscription);
}

export class FeatureGateError extends Error {
  constructor(public readonly feature: FeatureId) {
    super(`Feature "${feature}" requires an upgraded plan.`);
    this.name = "FeatureGateError";
  }
}

/**
 * Server-side guard for paid features. Throws {@link FeatureGateError} when the
 * current entitlement does not include the requested feature. Use in API
 * routes and server actions before performing paid work.
 */
export async function requireFeature(feature: FeatureId): Promise<Entitlement> {
  const entitlement = await getUserEntitlement();
  if (!entitlementHasFeature(entitlement, feature)) {
    throw new FeatureGateError(feature);
  }
  return entitlement;
}
