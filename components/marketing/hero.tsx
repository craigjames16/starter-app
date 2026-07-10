import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function MarketingHero() {
  return (
    <section className="mx-auto max-w-3xl text-center">
      <Badge variant="secondary" className="mb-6">
        Cursor-native SaaS starter
      </Badge>
      <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
        Ship a production-minded SaaS faster
      </h1>
      <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        {siteConfig.description} Auth, marketing pages, and a protected app shell
        are ready today. Connect Stripe when you are ready to go live.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link href="/signup" className={buttonVariants()}>
          Get started
        </Link>
        <Link href="/pricing" className={buttonVariants({ variant: "outline" })}>
          View pricing
        </Link>
      </div>
    </section>
  );
}
