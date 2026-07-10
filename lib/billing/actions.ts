"use server";

import { revalidatePath } from "next/cache";

import { requireUser } from "@/lib/auth/guards";
import { setMockPlan } from "@/lib/billing/mock";
import { isStripeConfigured } from "@/lib/stripe/client";

/**
 * Dev-only: toggle the simulated plan when Stripe is not configured. Has no
 * effect in live mode, where subscription state comes from Stripe webhooks.
 */
export async function setMockPlanAction(formData: FormData): Promise<void> {
  await requireUser();

  if (isStripeConfigured()) {
    return;
  }

  const plan = formData.get("plan") === "pro" ? "pro" : "free";
  await setMockPlan(plan);

  revalidatePath("/billing");
  revalidatePath("/dashboard");
  revalidatePath("/workspace");
}
