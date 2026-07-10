export const siteConfig = {
  name: "Cursor Ship Kit",
  description:
    "A production-minded SaaS starter built with Next.js, Supabase, and Stripe.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supportEmail: "hello@example.com",
  companyName: "Your Company",
  links: {
    docs: "/docs",
    github: "https://github.com",
  },
} as const;

export const marketingFeatures = [
  {
    title: "Auth & data",
    description:
      "Supabase auth, Postgres, RLS policies, and solo-user profiles are wired in.",
  },
  {
    title: "Billing-ready",
    description:
      "User-level subscriptions with Stripe Checkout, webhooks, and entitlement gating.",
  },
  {
    title: "Ship with Cursor",
    description:
      "Rules, PRDs, playbooks, and MCP workflows guide safe agent-assisted development.",
  },
] as const;

export const marketingFaqs = [
  {
    question: "Do I need all services connected on day one?",
    answer:
      "No. The app runs in mock mode without Supabase or Stripe keys so you can explore immediately.",
  },
  {
    question: "Is this solo-user or team-based?",
    answer:
      "This kit uses a solo-user model with user-level subscriptions. Team/org support is a future extension.",
  },
  {
    question: "Can I add product extensions?",
    answer:
      "Yes. Extension PRDs cover e-commerce, social media, and other foundations you can build on the workspace canvas.",
  },
] as const;

export const legalPlaceholders = {
  privacyLastUpdated: "June 13, 2026",
  termsLastUpdated: "June 13, 2026",
  privacyIntro:
    "Replace this placeholder privacy policy with your own legal copy before launch.",
  termsIntro:
    "Replace this placeholder terms of service with your own legal copy before launch.",
} as const;
