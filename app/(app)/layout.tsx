import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/auth/guards";
import { getProfile } from "@/lib/auth/session";
import { isAdminRole } from "@/lib/permissions/roles";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireUser();
  const profile = await getProfile(user.id);

  return (
    <AppShell
      userEmail={profile?.email ?? user.email ?? "Account"}
      showAdminLink={isAdminRole(profile?.role)}
    >
      {children}
    </AppShell>
  );
}
