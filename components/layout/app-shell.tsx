import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { AppNav } from "@/components/layout/app-nav";
import { MobileAppNav } from "@/components/layout/mobile-app-nav";
import { siteConfig } from "@/config/site";

export function AppShell({
  children,
  userEmail,
  showAdminLink = false,
}: {
  children: React.ReactNode;
  userEmail: string;
  showAdminLink?: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/dashboard" className="text-sm font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-zinc-500 sm:inline dark:text-zinc-400">
              {userEmail}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>
      <MobileAppNav showAdminLink={showAdminLink} />
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-6 py-8">
        <aside className="hidden w-48 shrink-0 md:block">
          <AppNav showAdminLink={showAdminLink} />
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
