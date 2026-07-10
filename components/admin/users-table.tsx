import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { AdminListUser } from "@/lib/admin/queries";

export function UsersTable({ users }: { users: AdminListUser[] }) {
  if (users.length === 0) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        No users match your search.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
        <thead className="bg-zinc-50 dark:bg-zinc-900">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-300">
              User
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-300">
              Role
            </th>
            <th className="px-4 py-3 text-left font-medium text-zinc-600 dark:text-zinc-300">
              Joined
            </th>
            <th className="px-4 py-3 text-right font-medium text-zinc-600 dark:text-zinc-300">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-4 py-3">
                <div className="font-medium text-zinc-900 dark:text-zinc-50">
                  {user.display_name ?? "—"}
                </div>
                <div className="text-zinc-500 dark:text-zinc-400">{user.email}</div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                  {user.role}
                </Badge>
              </td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                {new Date(user.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/admin/users/${user.id}`}
                  className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
