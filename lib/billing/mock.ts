import "server-only";

import { cookies } from "next/headers";

import type { PlanId } from "@/config/billing";

const MOCK_PLAN_COOKIE = "mock_plan";

/**
 * In mock mode (no STRIPE_SECRET_KEY) the chosen plan is stored in a cookie so
 * developers can toggle paid features without a real Stripe account.
 */
export async function getMockPlan(): Promise<PlanId> {
  const store = await cookies();
  return store.get(MOCK_PLAN_COOKIE)?.value === "pro" ? "pro" : "free";
}

export async function setMockPlan(plan: PlanId): Promise<void> {
  const store = await cookies();
  store.set(MOCK_PLAN_COOKIE, plan, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}
