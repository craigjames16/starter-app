export type PlanId = "free" | "pro";

export type Plan = {
  id: PlanId;
  name: string;
  description: string;
  priceLabel: string;
  priceNote: string;
  stripePriceId?: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

function getStripePricePro(): string | undefined {
  const value = process.env.STRIPE_PRICE_PRO;
  return value && value.trim() !== "" ? value : undefined;
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    description: "Get started with the SaaS skeleton and core auth.",
    priceLabel: "$0",
    priceNote: "forever",
    features: [
      "Auth and protected app area",
      "Dashboard and account pages",
      "Marketing site",
      "Mock billing mode",
    ],
    cta: "Get started",
  },
  {
    id: "pro",
    name: "Pro",
    description: "Unlock paid features when Stripe billing is connected.",
    priceLabel: "$29",
    priceNote: "per month",
    stripePriceId: getStripePricePro(),
    features: [
      "Everything in Free",
      "Stripe Checkout and Customer Portal",
      "Paid feature gating",
      "Extension-ready workspace",
    ],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
];

export const planFeatures = {
  workspace_pro: ["pro"],
} as const satisfies Record<string, PlanId[]>;

export function getPlanById(id: PlanId): Plan {
  const plan = plans.find((entry) => entry.id === id);
  if (!plan) {
    throw new Error(`Unknown plan: ${id}`);
  }
  return plan;
}
