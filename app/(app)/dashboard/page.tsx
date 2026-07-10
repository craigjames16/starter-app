import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSessionContext } from "@/lib/auth/session";
import { getUserEntitlement } from "@/lib/billing/gate";
import { getPlanById } from "@/config/billing";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const { user, profile } = await getSessionContext();
  const entitlement = await getUserEntitlement();
  const plan = getPlanById(entitlement.plan);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Welcome back{profile?.display_name ? `, ${profile.display_name}` : ""}.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Your profile and session</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-zinc-500">Email:</span> {profile?.email ?? user?.email}
            </p>
            <p>
              <span className="text-zinc-500">Role:</span>{" "}
              <Badge variant="secondary">{profile?.role ?? "user"}</Badge>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Subscription</CardTitle>
            <CardDescription>User-level billing status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{plan.name}</span>
              <Badge variant={entitlement.hasPaidAccess ? "success" : "secondary"}>
                {entitlement.status}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              {entitlement.warning ??
                "Subscription status is synced from Stripe webhooks (or simulated in mock mode)."}
            </p>
            <Link href="/billing" className={buttonVariants({ variant: "outline", className: "mt-4 inline-flex" })}>
              Go to billing
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
