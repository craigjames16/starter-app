import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BillingActionButton } from "@/components/billing/billing-action-button";
import { MockBillingToggle } from "@/components/billing/mock-billing-toggle";
import { getPlanById } from "@/config/billing";
import { getUserEntitlement } from "@/lib/billing/gate";
import { isStripeConfigured } from "@/lib/stripe/client";

export const metadata = {
  title: "Billing",
};

type BillingPageProps = {
  searchParams: Promise<{ checkout?: string }>;
};

export default async function BillingPage({ searchParams }: BillingPageProps) {
  const { checkout } = await searchParams;
  const entitlement = await getUserEntitlement();
  const stripeLive = isStripeConfigured();

  const currentPlan = getPlanById(entitlement.plan);
  const proPlan = getPlanById("pro");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Manage your user-level subscription. Subscription status is the source
          of truth for paid features.
        </p>
      </div>

      {checkout === "success" ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
          Checkout complete. Your subscription will appear here once Stripe
          confirms the payment.
        </div>
      ) : null}
      {checkout === "cancelled" ? (
        <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Checkout cancelled. You can upgrade whenever you are ready.
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Current plan</CardTitle>
          <CardDescription>{currentPlan.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">{currentPlan.name}</span>
            <Badge variant={entitlement.hasPaidAccess ? "success" : "secondary"}>
              {entitlement.status}
            </Badge>
          </div>
          {entitlement.warning ? (
            <p className="text-sm text-amber-700 dark:text-amber-400">
              {entitlement.warning}
            </p>
          ) : null}
        </CardContent>
      </Card>

      {stripeLive ? (
        entitlement.hasPaidAccess ? (
          <Card>
            <CardHeader>
              <CardTitle>Manage subscription</CardTitle>
              <CardDescription>
                Update payment method, view invoices, or cancel in the Stripe
                Customer Portal.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BillingActionButton
                endpoint="/api/stripe/portal"
                label="Open billing portal"
                variant="outline"
              />
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Upgrade to {proPlan.name}</CardTitle>
              <CardDescription>{proPlan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-2xl font-semibold">
                {proPlan.priceLabel}
                <span className="ml-2 text-sm font-normal text-zinc-500">
                  {proPlan.priceNote}
                </span>
              </p>
              <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                {proPlan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <BillingActionButton
                endpoint="/api/stripe/checkout"
                label={proPlan.cta}
              />
            </CardContent>
          </Card>
        )
      ) : (
        <MockBillingToggle currentPlan={entitlement.plan} />
      )}
    </div>
  );
}
