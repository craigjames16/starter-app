import "server-only";

import { createAdminClientOrNull } from "@/lib/supabase/admin";
import type { AppRole, Profile, Subscription, SubscriptionStatus } from "@/types/supabase";

export type AdminListUser = Pick<
  Profile,
  "id" | "email" | "display_name" | "role" | "created_at"
>;

export type AdminUserDetail = AdminListUser & {
  subscription: Pick<
    Subscription,
    "status" | "stripe_price_id" | "current_period_end" | "cancel_at_period_end"
  > | null;
  usageSummary: {
    usageEvents: number;
  };
};

export type AdminDashboardMetrics = {
  totalUsers: number;
  adminUsers: number;
  activeSubscriptions: number;
  newContactMessages: number;
};

export type UsageAggregateRow = {
  eventType: string;
  totalQuantity: number;
  eventCount: number;
};

const ACTIVE_SUBSCRIPTION_STATUSES: SubscriptionStatus[] = [
  "active",
  "trialing",
  "past_due",
];

function adminUnavailable<T>(fallback: T): T {
  return fallback;
}

export function isAdminDataAvailable(): boolean {
  return createAdminClientOrNull() !== null;
}

export async function listUsers(options: {
  query?: string;
  page?: number;
  pageSize?: number;
}): Promise<{
  users: AdminListUser[];
  total: number;
  page: number;
  pageSize: number;
}> {
  const admin = createAdminClientOrNull();
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, options.pageSize ?? 20));
  const offset = (page - 1) * pageSize;

  if (!admin) {
    return adminUnavailable({ users: [], total: 0, page, pageSize });
  }

  let request = admin
    .from("profiles")
    .select("id, email, display_name, role, created_at", { count: "exact" });

  const query = options.query?.trim();
  if (query) {
    request = request.or(
      `email.ilike.%${query}%,display_name.ilike.%${query}%`,
    );
  }

  const { data, count, error } = await request
    .order("created_at", { ascending: false })
    .range(offset, offset + pageSize - 1);

  if (error) {
    throw error;
  }

  return {
    users: data ?? [],
    total: count ?? 0,
    page,
    pageSize,
  };
}

export async function getUserDetail(userId: string): Promise<AdminUserDetail | null> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    return null;
  }

  const { data: profile, error: profileError } = await admin
    .from("profiles")
    .select("id, email, display_name, role, created_at")
    .eq("id", userId)
    .maybeSingle();

  if (profileError) {
    throw profileError;
  }

  if (!profile) {
    return null;
  }

  const [{ data: subscription }, { count: usageEvents }] = await Promise.all([
    admin
      .from("subscriptions")
      .select("status, stripe_price_id, current_period_end, cancel_at_period_end")
      .eq("user_id", userId)
      .maybeSingle(),
    admin
      .from("usage_events")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId),
  ]);

  return {
    ...profile,
    subscription: subscription ?? null,
    usageSummary: {
      usageEvents: usageEvents ?? 0,
    },
  };
}

export async function getDashboardMetrics(): Promise<AdminDashboardMetrics> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    return adminUnavailable({
      totalUsers: 0,
      adminUsers: 0,
      activeSubscriptions: 0,
      newContactMessages: 0,
    });
  }

  const [
    { count: totalUsers },
    { count: adminUsers },
    { count: activeSubscriptions },
    { count: newContactMessages },
  ] = await Promise.all([
    admin.from("profiles").select("*", { count: "exact", head: true }),
    admin
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "admin" satisfies AppRole),
    admin
      .from("subscriptions")
      .select("*", { count: "exact", head: true })
      .in("status", ACTIVE_SUBSCRIPTION_STATUSES),
    admin
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  return {
    totalUsers: totalUsers ?? 0,
    adminUsers: adminUsers ?? 0,
    activeSubscriptions: activeSubscriptions ?? 0,
    newContactMessages: newContactMessages ?? 0,
  };
}

export async function getRecentAuditEvents(limit = 10) {
  const admin = createAdminClientOrNull();
  if (!admin) {
    return [];
  }

  const { data, error } = await admin
    .from("admin_audit_events")
    .select("id, actor_id, action, target_type, target_id, metadata, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function getUsageAggregates(): Promise<{
  totals: {
    usageEvents: number;
  };
  byEventType: UsageAggregateRow[];
}> {
  const admin = createAdminClientOrNull();
  if (!admin) {
    return adminUnavailable({
      totals: { usageEvents: 0 },
      byEventType: [],
    });
  }

  const [{ count: usageEvents }, { data: events }] = await Promise.all([
    admin.from("usage_events").select("*", { count: "exact", head: true }),
    admin.from("usage_events").select("event_type, quantity"),
  ]);

  const byType = new Map<string, { totalQuantity: number; eventCount: number }>();

  for (const row of events ?? []) {
    const current = byType.get(row.event_type) ?? {
      totalQuantity: 0,
      eventCount: 0,
    };
    current.totalQuantity += row.quantity;
    current.eventCount += 1;
    byType.set(row.event_type, current);
  }

  const byEventType = [...byType.entries()]
    .map(([eventType, stats]) => ({
      eventType,
      totalQuantity: stats.totalQuantity,
      eventCount: stats.eventCount,
    }))
    .sort((a, b) => b.totalQuantity - a.totalQuantity);

  return {
    totals: {
      usageEvents: usageEvents ?? 0,
    },
    byEventType,
  };
}
