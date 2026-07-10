import Link from "next/link";

import { PageHeader } from "@/components/marketing/page-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "About",
  description: "Learn what Cursor Ship Kit includes and who it is for.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <PageHeader
        title={`About ${siteConfig.name}`}
        description="A Cursor-native shipping system for builders who want a real SaaS foundation—not just a prompt pack."
      />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>What you get</CardTitle>
            <CardDescription>More than a starter repo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <p>A working Next.js app with auth, marketing pages, and a protected app area.</p>
            <p>Cursor rules, PRDs, MCP workflows, playbooks, and checklists that encode senior-engineer judgment.</p>
            <p>Extension PRDs for e-commerce, social, and other product types.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Who it is for</CardTitle>
            <CardDescription>Solo builders and small teams shipping fast</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <p>Indie hackers, founders, and developers using Cursor to ship a production-minded SaaS MVP.</p>
            <p>The kit defaults to a solo-user model with user-level subscriptions.</p>
          </CardContent>
        </Card>
      </div>
      <div className="text-center">
        <Link href="/signup" className={buttonVariants()}>
          Start building
        </Link>
      </div>
    </div>
  );
}
