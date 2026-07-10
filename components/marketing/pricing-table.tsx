import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { plans, type PlanId } from "@/config/billing";
import { cn } from "@/lib/utils";

function getPlanHref(planId: PlanId) {
  if (planId === "free") {
    return "/signup";
  }
  return "/billing";
}

export function PricingTable() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={cn(plan.highlighted && "border-zinc-900 dark:border-zinc-100")}
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{plan.name}</CardTitle>
              {plan.highlighted ? <Badge>Popular</Badge> : null}
            </div>
            <CardDescription>{plan.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-3xl font-semibold tracking-tight">
                {plan.priceLabel}
              </span>
              <span className="ml-2 text-sm text-zinc-500">{plan.priceNote}</span>
            </div>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            {plan.id === "pro" && !plan.stripePriceId ? (
              <p className="text-xs text-amber-700 dark:text-amber-300">
                Running in mock billing mode. Set STRIPE_PRICE_PRO to enable real
                checkout.
              </p>
            ) : null}
          </CardContent>
          <CardFooter>
            <Link href={getPlanHref(plan.id)} className={buttonVariants({ className: "w-full" })}>
              {plan.cta}
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
