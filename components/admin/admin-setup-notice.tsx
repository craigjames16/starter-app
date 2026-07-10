import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AdminSetupNotice() {
  return (
    <Card className="border-dashed border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40">
      <CardHeader>
        <CardTitle>Admin data requires service role</CardTitle>
        <CardDescription>
          Set <code>SUPABASE_SECRET_KEY</code> to load cross-user admin data and
          perform role changes. See{" "}
          <code>docs/setup/03-supabase-setup.md</code> in the kit.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-amber-900 dark:text-amber-200">
        Role changes and audit logging always use the admin client. Without the
        secret key, lists and metrics stay empty.
      </CardContent>
    </Card>
  );
}
