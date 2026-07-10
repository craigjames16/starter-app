import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUserEntitlement } from "@/lib/billing/gate";
import { entitlementHasFeature } from "@/lib/billing/entitlements";

export const metadata = {
  title: "Workspace",
};

export default async function WorkspacePage() {
  const entitlement = await getUserEntitlement();
  const canUseProWorkspace = entitlementHasFeature(entitlement, "workspace_pro");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Workspace</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Example protected page — replace this canvas with your product functionality.
        </p>
      </div>

      {canUseProWorkspace ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-12 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          Your Pro app canvas goes here.
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Pro feature</CardTitle>
            <CardDescription>
              The Pro workspace is gated server-side via{" "}
              <code>requireFeature</code>. Upgrade to unlock it.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/billing" className={buttonVariants()}>
              View plans
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
