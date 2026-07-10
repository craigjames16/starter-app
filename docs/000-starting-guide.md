# Cursor Ship Kit Starting Guide

Cursor Ship Kit is a CTO-grade starting system for business builders who want to use Cursor to build real software without starting from a blank repo, a generic boilerplate, or unsafe AI-generated chaos.

It gives you a working SaaS foundation, setup guidance, modern tool integrations, MCP-assisted workflows, Cursor rules, and expert skills so you can start building from structure instead of guessing your way through the technical foundation.

## 1. What Cursor Ship Kit Is

Cursor Ship Kit is the safer way to start vibe coding a software idea.

It is built for people who understand a business problem, workflow, audience, or opportunity, but do not want to become full-time application architects before they can test an idea. The kit gives you the common product plumbing first: authentication, protected pages, billing foundations, admin basics, database setup, deployment guidance, and a blank workspace for your own product feature.

The goal is not to hide the technical reality of software. The goal is to package a stronger starting point so Cursor has a real foundation to extend.

Instead of asking an AI agent to invent your entire app from scratch, you start with a working system and let Cursor make focused changes inside clear boundaries.

## 2. Who This Is For

Cursor Ship Kit is designed for:

- Business owners who want to prototype or launch a software idea.
- Consultants who want to turn repeatable expertise into a product.
- Operators who want to build internal tools, dashboards, or workflow apps.
- Founders who want to test a SaaS idea before hiring a full engineering team.
- Product-minded builders who are comfortable learning tools but are not senior developers.
- Semi-technical users who want Cursor to help them build, but want safer guardrails around the work.

The secondary audience is developers, fractional CTOs, agencies, and technical consultants who want a clean starting point for AI-assisted client work.

You do not need to be a senior developer to use the kit. You should be willing to follow setup steps, review AI-generated changes, keep secrets private, and test important flows before launch.

## 3. The Tools You Keep Hearing About

Cursor Ship Kit brings together the modern tools many builders hear about but may not yet know how to combine safely.


| Tool     | Plain-English Role                                                       |
| -------- | ------------------------------------------------------------------------ |
| Cursor   | The AI coding environment where you build and modify the app             |
| Supabase | Login, users, database, and secure data access                           |
| Stripe   | Payments, subscriptions, checkout, and customer billing                  |
| Vercel   | Hosting and deployment so the app can go online                          |
| MCP      | A controlled connection between Cursor and outside tools                 |
| Skills   | Expert instructions that help Cursor handle specialized work more safely |


You do not need to be an expert in all of these tools before starting. The kit introduces them as you need them and gives Cursor more context for working with them responsibly.

## 4. Why MCP And Skills Matter

Prompting alone is not the same as building safely.

Senior product teams do not just write code. They use systems, patterns, reviews, rules, specialized tools, and clear boundaries. Cursor Ship Kit brings some of that operating discipline into a starter package.

MCP lets Cursor connect to services like Supabase, Stripe, and Vercel in a controlled way. That means Cursor can inspect projects, verify setup, list configuration, and sometimes make approved changes without you manually clicking through every screen.

Skills give Cursor task-specific expert guidance. For example, Supabase-focused skills help with database, authentication, Row Level Security, and Postgres work. They help Cursor understand the kind of careful steps a more experienced technical person would take.

Together, MCP and skills make the kit more than a codebase. They give Cursor a better way to work.

## 5. What Is Included

This repo contains the starter app plus the guidance files that make it easier to build with Cursor.


| Path                               | What It Is For                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `starter-app/`                     | The working Next.js application you run, edit, deploy, and extend                                |
| `docs/`                            | The setup and operating guide for local setup, providers, and deployment                         |
| `cursor-rules/`                    | Rules that guide Cursor and agents when they work in this codebase                               |
| `starter-app/.agents/skills/`      | Supabase-focused skills for database, auth, RLS, and Postgres work                               |
| `starter-app/supabase/migrations/` | Database migrations that create the starter schema, roles, functions, triggers, and RLS policies |
| `starter-app/.env.example`         | The environment variable template you copy for local setup                                       |


The Starting Guide is the primary product guide. Any planning documents in `prds/` are optional historical or internal planning material, not the main setup path.

## 6. What The Starter App Gives You

The starter app lives in `starter-app/`. It is a Next.js App Router project with TypeScript, Tailwind CSS, Supabase, and Stripe.

It includes a public product shell:

- Landing page
- Pricing page
- About page
- Contact form
- Privacy and terms placeholders

It includes an authentication foundation:

- Signup
- Login
- Forgot password
- Reset password
- Supabase auth callback
- Protected route handling

It includes authenticated app areas:

- Dashboard
- Blank workspace
- Billing page
- Account page
- Settings page

It includes admin foundations:

- Admin overview
- User list and search
- User detail and role management
- Usage and audit basics

It includes technical foundations:

- Supabase browser, server, middleware, and admin clients
- Stripe Checkout, Customer Portal, and webhook handling
- Database migrations and Row Level Security expectations
- Environment validation
- Mock mode so the app can run before real services are connected
- Server-side auth and admin checks
- Configuration files for site, navigation, and billing

The app is intentionally generic at the business layer. It gives you the shell most SaaS products need, then leaves space for your actual idea.

## 7. Where Your Product Idea Goes

Your product starts in the authenticated workspace.

Use `/workspace` as the first place to build the feature that makes your app specific: an AI tool, client portal, booking flow, dashboard, internal workflow, ecommerce extension, content tool, or any other business-specific experience.

As the product grows, keep the app organized:

- Put user-facing app routes under `app/(app)/`.
- Put shared interface pieces in `components/`.
- Put server-side data access and business logic in `lib/`.
- Put billing plans, prices, and entitlements in `config/billing.ts`.
- Use server-side checks for auth, roles, billing, and sensitive data.

The point is to let Cursor extend the foundation, not reinvent it. When you ask Cursor to build a feature, give it the existing structure and rules as context.

## 8. Safe Vibe Coding Workflow

Use this workflow when you are setting up the kit for the first time:

1. Open the kit repo in Cursor.
2. Read this Starting Guide.
3. Follow [001-local-development-setup.md](./001-local-development-setup.md) to run the app locally in mock mode.
4. Create your Supabase project and Stripe account.
5. Connect Supabase and Stripe MCP in Cursor.
6. Apply database migrations only after Cursor summarizes them and you approve the write.
7. Configure billing in Stripe test mode.
8. Build your first product feature in `/workspace`.
9. Smoke test signup, login, protected pages, billing, and admin access.
10. Deploy to Vercel when auth, billing, and your first feature work locally.

Use one Supabase project for both local development and your deployed app. Use Stripe test mode until you are ready to charge real customers. Do not paste secret keys into chat, docs, commits, or screenshots. Do not approve agent writes until you know which project or account the agent is targeting.

## 9. Accounts You Will Need

You will need these accounts to use the full kit:


| Account                        | Why You Need It                                                        |
| ------------------------------ | ---------------------------------------------------------------------- |
| Cursor                         | To work with the app using AI-assisted coding, rules, MCP, and skills  |
| Supabase                       | To handle login, users, database, Row Level Security, and auth emails  |
| Stripe                         | To handle checkout, subscriptions, billing, and customer payment flows |
| Vercel                         | To deploy the app online                                               |
| GitHub or another Git provider | To store the repo and connect it to deployment                         |


Get everything working locally first. Deploy when auth, billing, and your core feature work. Use Stripe test mode until you are ready for real payments.

## Recommended Setup Order

After reading this guide, continue with the detailed setup docs:

1. [001-local-development-setup.md](./001-local-development-setup.md)
2. [002-supabase-setup.md](./002-supabase-setup.md)
3. [003-stripe-setup.md](./003-stripe-setup.md)
4. [004-deploy-to-vercel.md](./004-deploy-to-vercel.md)
5. [005-bonus-preprod-environment.md](./005-bonus-preprod-environment.md) (bonus — separate pre-prod from production later)

