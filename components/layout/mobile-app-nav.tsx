"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { appNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function MobileAppNav({ showAdminLink = false }: { showAdminLink?: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto border-b border-zinc-200 px-6 py-3 md:hidden dark:border-zinc-800">
      {appNav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "shrink-0 rounded-md px-3 py-1.5 text-sm transition-colors",
            pathname === item.href || pathname.startsWith(`${item.href}/`)
              ? "bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
              : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50",
          )}
        >
          {item.label}
        </Link>
      ))}
      {showAdminLink ? (
        <Link
          href="/admin"
          className={cn(
            "shrink-0 rounded-md px-3 py-1.5 text-sm transition-colors",
            pathname.startsWith("/admin")
              ? "bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
              : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50",
          )}
        >
          Admin
        </Link>
      ) : null}
    </nav>
  );
}
