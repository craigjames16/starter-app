import { setMockPlanAction } from "@/lib/billing/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PlanId } from "@/config/billing";

export function MockBillingToggle({ currentPlan }: { currentPlan: PlanId }) {
  const nextPlan: PlanId = currentPlan === "pro" ? "free" : "pro";

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>Mock billing</CardTitle>
        <CardDescription>
          Stripe is not configured, so plans are simulated for local development.
          Connect Stripe to enable real Checkout and the Customer Portal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={setMockPlanAction}>
          <input type="hidden" name="plan" value={nextPlan} />
          <Button type="submit" variant={nextPlan === "pro" ? "default" : "outline"}>
            {nextPlan === "pro" ? "Simulate upgrade to Pro" : "Simulate downgrade to Free"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
