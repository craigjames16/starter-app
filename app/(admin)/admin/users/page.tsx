import Link from "next/link";

import { AdminSetupNotice } from "@/components/admin/admin-setup-notice";
import { UsersTable } from "@/components/admin/users-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listUsers, isAdminDataAvailable } from "@/lib/admin/queries";

export const metadata = {
  title: "Admin · Users",
};

type UsersPageProps = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export default async function AdminUsersPage({ searchParams }: UsersPageProps) {
  const { q, page: pageParam } = await searchParams;
  const page = Number(pageParam ?? "1");
  const result = await listUsers({
    query: q,
    page: Number.isFinite(page) ? page : 1,
  });
  const { users, total, pageSize, page: currentPage } = result;
  const dataAvailable = isAdminDataAvailable();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Search profiles and manage roles. Role changes are audited.
        </p>
      </div>

      {!dataAvailable ? <AdminSetupNotice /> : null}

      <form className="flex flex-wrap gap-3" method="get">
        <Input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Search by email or name"
          className="max-w-sm"
        />
        <Button type="submit" variant="outline">
          Search
        </Button>
      </form>

      <UsersTable users={users} />

      {totalPages > 1 ? (
        <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <span>
            Page {currentPage} of {totalPages} · {total} users
          </span>
          <div className="flex gap-2">
            {currentPage > 1 ? (
              <Link
                href={`/admin/users?q=${encodeURIComponent(q ?? "")}&page=${currentPage - 1}`}
                className="underline"
              >
                Previous
              </Link>
            ) : null}
            {currentPage < totalPages ? (
              <Link
                href={`/admin/users?q=${encodeURIComponent(q ?? "")}&page=${currentPage + 1}`}
                className="underline"
              >
                Next
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
