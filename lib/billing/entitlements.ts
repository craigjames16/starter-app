import { planFeatures, type PlanId } from "@/config/billing";
import type { Subscription, SubscriptionStatus } from "@/types/supabase";

export type FeatureId = keyof typeof planFeatures;

export type Entitlement = {
  plan: PlanId;
  status: SubscriptionStatus | "none";
  hasPaidAccess: boolean;
  /** Non-blocking warning to surface in the UI (e.g. past due, ending soon). */
  warning?: string;
  /** True when derived from mock mode rather than real Stripe state. */
  mock: boolean;
};

export const FREE_ENTITLEMENT: Entitlement = {
  plan: "free",
  status: "none",
  hasPaidAccess: false,
  mock: false,
};

const PAID_ACCESS_STATUSES: SubscriptionStatus[] = [
  "active",
  "trialing",
  "past_due",
];

type SubscriptionLike = Pick<
  Subscription,
  "status" | "cancel_at_period_end" | "current_period_end"
>;

export function resolveEntitlement(
  subscription: SubscriptionLike | null,
): Entitlement {
  if (!subscription) {
    return FREE_ENTITLEMENT;
  }

  const { status } = subscription;

  if (PAID_ACCESS_STATUSES.includes(status)) {
    return {
      plan: "pro",
      status,
      hasPaidAccess: true,
      mock: false,
      warning:
        status === "past_due"
          ? "Your last payment failed. Update your payment method to keep Pro access."
          : undefined,
    };
  }

  if (status === "canceled") {
    const periodActive = subscription.current_period_end
      ? new Date(subscription.current_period_end).getTime() > Date.now()
      : false;

    if (subscription.cancel_at_period_end && periodActive) {
      return {
        plan: "pro",
        status,
        hasPaidAccess: true,
        mock: false,
        warning: "Your subscription will end at the close of the billing period.",
      };
    }
  }

  return { plan: "free", status, hasPaidAccess: false, mock: false };
}

export function hasFeature(plan: PlanId, feature: FeatureId): boolean {
  const allowed = planFeatures[feature] as readonly PlanId[];
  return allowed.includes(plan);
}

export function entitlementHasFeature(
  entitlement: Entitlement,
  feature: FeatureId,
): boolean {
  return hasFeature(entitlement.plan, feature);
}
