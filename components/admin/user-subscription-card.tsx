import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AdminUserDetail } from "@/lib/admin/queries";

export function UserSubscriptionCard({
  subscription,
}: {
  subscription: AdminUserDetail["subscription"];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subscription</CardTitle>
        <CardDescription>User-level billing status from the database</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {subscription ? (
          <>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">Status</span>
              <Badge
                variant={
                  subscription.status === "active" || subscription.status === "trialing"
                    ? "success"
                    : "secondary"
                }
              >
                {subscription.status}
              </Badge>
            </div>
            <p>
              <span className="text-zinc-500">Price ID:</span>{" "}
              {subscription.stripe_price_id ?? "—"}
            </p>
            <p>
              <span className="text-zinc-500">Period end:</span>{" "}
              {subscription.current_period_end
                ? new Date(subscription.current_period_end).toLocaleString()
                : "—"}
            </p>
            {subscription.cancel_at_period_end ? (
              <p className="text-amber-700 dark:text-amber-400">
                Cancels at period end
              </p>
            ) : null}
          </>
        ) : (
          <p className="text-zinc-500 dark:text-zinc-400">
            No subscription row found for this user.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
