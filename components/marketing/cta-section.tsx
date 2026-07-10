import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
      <h2 className="text-2xl font-semibold tracking-tight">Ready to build?</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
        Create an account, explore the protected app area, and follow the kit PRDs to
        connect Supabase and Stripe.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/signup" className={buttonVariants()}>
          Create account
        </Link>
        <Link href="/contact" className={buttonVariants({ variant: "outline" })}>
          Contact us
        </Link>
      </div>
    </section>
  );
}
