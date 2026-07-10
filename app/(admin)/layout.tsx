import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth/guards";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { profile, user } = await requireAdmin();

  return (
    <AdminShell userEmail={profile.email ?? user.email ?? "Admin"}>
      {children}
    </AdminShell>
  );
}
