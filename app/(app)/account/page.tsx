import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSessionContext } from "@/lib/auth/session";

export const metadata = {
  title: "Account",
};

export default async function AccountPage() {
  const { user, profile } = await getSessionContext();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Account</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Manage your account details.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Solo-user account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="text-zinc-500">User ID:</span> {user?.id}
          </p>
          <p>
            <span className="text-zinc-500">Email:</span> {profile?.email ?? user?.email}
          </p>
          <p>
            <span className="text-zinc-500">Display name:</span>{" "}
            {profile?.display_name ?? "—"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
