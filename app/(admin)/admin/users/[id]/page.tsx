import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminSetupNotice } from "@/components/admin/admin-setup-notice";
import { RoleChangeForm } from "@/components/admin/role-change-form";
import { UserSubscriptionCard } from "@/components/admin/user-subscription-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUserDetail, isAdminDataAvailable } from "@/lib/admin/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUserDetail(id);
  return {
    title: user ? `Admin · ${user.email}` : "Admin · User",
  };
}

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUserDetail(id);
  const dataAvailable = isAdminDataAvailable();

  if (!user && dataAvailable) {
    notFound();
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <Link href="/admin/users" className={buttonVariants({ variant: "outline" })}>
          Back to users
        </Link>
        <AdminSetupNotice />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/users" className={buttonVariants({ variant: "outline" })}>
        Back to users
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {user.display_name ?? user.email}
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{user.email}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Account metadata</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-zinc-500">User ID:</span> {user.id}
            </p>
            <p>
              <span className="text-zinc-500">Role:</span>{" "}
              <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                {user.role}
              </Badge>
            </p>
            <p>
              <span className="text-zinc-500">Joined:</span>{" "}
              {new Date(user.created_at).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <UserSubscriptionCard subscription={user.subscription} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage</CardTitle>
          <CardDescription>
            Extension data when product features record usage events
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm">
          <p>
            <span className="text-zinc-500">Usage events:</span>{" "}
            {user.usageSummary.usageEvents}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Role management</CardTitle>
          <CardDescription>
            Updates run through a server action and write an audit event.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {dataAvailable ? (
            <RoleChangeForm userId={user.id} currentRole={user.role} />
          ) : (
            <AdminSetupNotice />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
