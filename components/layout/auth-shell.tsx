import Link from "next/link";

import { siteConfig } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();

  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-12">
      <div className="mb-8 text-center">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
      </div>
      <div className="w-full max-w-md space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        {!configured ? (
          <div
            className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200"
            role="alert"
          >
            Supabase is not configured. Add your project URL and publishable key
            to <code className="text-xs">.env.local</code>. See{" "}
            <code className="text-xs">docs/setup/03-supabase-setup.md</code>.
          </div>
        ) : null}
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
