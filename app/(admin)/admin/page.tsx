import { AuditFeed } from "@/components/admin/audit-feed";
import { AdminSetupNotice } from "@/components/admin/admin-setup-notice";
import { StatCard } from "@/components/admin/stat-card";
import {
  getDashboardMetrics,
  getRecentAuditEvents,
  isAdminDataAvailable,
} from "@/lib/admin/queries";

export const metadata = {
  title: "Admin",
};

export default async function AdminOverviewPage() {
  const [metrics, auditEvents] = await Promise.all([
    getDashboardMetrics(),
    getRecentAuditEvents(8),
  ]);
  const dataAvailable = isAdminDataAvailable();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin overview</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Solo-user metrics, audit trail, and cross-user visibility for admins only.
        </p>
      </div>

      {!dataAvailable ? <AdminSetupNotice /> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={metrics.totalUsers} />
        <StatCard label="Admins" value={metrics.adminUsers} />
        <StatCard
          label="Active subscriptions"
          value={metrics.activeSubscriptions}
          hint="active, trialing, or past_due"
        />
        <StatCard label="New contact messages" value={metrics.newContactMessages} />
      </div>

      <AuditFeed events={auditEvents} />
    </div>
  );
}
