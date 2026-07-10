import { AdminSetupNotice } from "@/components/admin/admin-setup-notice";
import { StatCard } from "@/components/admin/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUsageAggregates, isAdminDataAvailable } from "@/lib/admin/queries";

export const metadata = {
  title: "Admin · Usage",
};

export default async function AdminUsagePage() {
  const { totals, byEventType } = await getUsageAggregates();
  const dataAvailable = isAdminDataAvailable();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Usage</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Aggregates from <code>usage_events</code>. Populates when extension
          features record events.
        </p>
      </div>

      {!dataAvailable ? <AdminSetupNotice /> : null}

      <div className="grid gap-4 sm:grid-cols-1">
        <StatCard label="Usage events" value={totals.usageEvents} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>By event type</CardTitle>
          <CardDescription>Quantity totals grouped by event_type</CardDescription>
        </CardHeader>
        <CardContent>
          {byEventType.length === 0 ? (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No usage events recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
                <thead>
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Event type</th>
                    <th className="px-3 py-2 text-left font-medium">Events</th>
                    <th className="px-3 py-2 text-left font-medium">Total quantity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {byEventType.map((row) => (
                    <tr key={row.eventType}>
                      <td className="px-3 py-2 font-medium">{row.eventType}</td>
                      <td className="px-3 py-2">{row.eventCount}</td>
                      <td className="px-3 py-2">{row.totalQuantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
