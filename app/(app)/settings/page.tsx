import Link from "next/link";

import { ProfileSettingsForm } from "@/components/auth/profile-settings-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { getSessionContext } from "@/lib/auth/session";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { profile } = await getSessionContext();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Update your profile and account preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>This name appears in the app shell and dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileSettingsForm
            defaultDisplayName={profile?.display_name ?? ""}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account & billing</CardTitle>
          <CardDescription>Manage login details and subscription settings.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href="/account" className={buttonVariants({ variant: "outline" })}>
            View account
          </Link>
          <Link href="/billing" className={buttonVariants({ variant: "outline" })}>
            Manage billing
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
