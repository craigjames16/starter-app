import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        The page you requested does not exist or may have moved.
      </p>
      <Link href="/" className={buttonVariants({ className: "mt-8" })}>
        Back home
      </Link>
    </div>
  );
}
