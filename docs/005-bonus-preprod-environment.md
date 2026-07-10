# Bonus: Pre-Prod Environment

This is an optional guide for after you have deployed and have real users or real data you do not want to risk during local development.

The default Cursor Ship Kit path uses **one Supabase project** for both local development and your deployed app. That is simple to start with, but it means local dev and agent experiments write to the same database as production.

This guide shows how to split environments: keep production on Vercel with your existing Supabase project, and point local development at a separate pre-prod (development) Supabase project with Stripe test mode.

## When You Need This

Consider a pre-prod split when:

- You have real users signing up on the deployed app.
- You are nervous about running migrations or schema experiments locally against production data.
- You want Cursor agents to have a safe sandbox for database writes.
- You want pull request previews on Vercel that do not touch production data.

You do not need this on day one. Follow the main guides first, deploy, and come back here when the shared-database risk matters.

## What You Will End Up With

| Environment | App | Supabase | Stripe |
| --- | --- | --- | --- |
| Local | `localhost:3000` | Pre-prod (dev) project | Test mode |
| Vercel Production | Your live domain | Production project (your original) | Live mode |
| Vercel Preview (optional) | PR/branch URLs | Pre-prod project | Test mode |

## 1. Create A Pre-Prod Supabase Project

1. In [supabase.com/dashboard](https://supabase.com/dashboard), create a new project for pre-prod. Use a clear name such as `yourapp-dev`.
2. Choose a strong database password and save it in a secure store.
3. Copy the pre-prod **project ref** from the dashboard URL or **Project Settings → General**.

Your original Supabase project becomes production-only on Vercel. Local development moves to the new project.

### Apply Migrations To The Pre-Prod Project

Reuse the MCP flow from [002-supabase-setup.md](./002-supabase-setup.md), but scope it to the pre-prod project ref.

```text
Use Supabase MCP to set up the Cursor Ship Kit database in my PRE-PROD (development) project.

Before making changes:
1. List my Supabase projects and confirm the pre-prod project ref (NOT my production project).
2. Read the migration files in supabase/migrations/.
3. Summarize what each migration will do.
4. Ask for approval before applying anything.

After approval:
1. Apply the migrations in order against the pre-prod project.
2. Verify the expected tables, functions, triggers, and RLS policies exist.
3. Report what changed.
```

Confirm the agent is targeting the pre-prod project, not production, before approving.

### Configure Pre-Prod Auth URLs

In the **pre-prod** project under **Authentication → URL Configuration**:

| Setting | Value |
| --- | --- |
| Site URL | `http://localhost:3000` |
| Redirect URL | `http://localhost:3000/auth/callback` |
| Redirect URL | `http://localhost:3000/**` |

If you use Vercel preview deployments with the pre-prod database, add each preview URL pattern to the redirect allow-list.

In your **production** project, remove the localhost redirect URLs if you no longer want local dev hitting production. Keep only your deployed domain URLs. See [004-deploy-to-vercel.md](./004-deploy-to-vercel.md).

## 2. Repoint Local `.env.local` To Pre-Prod

Swap your Supabase values in `.env.local` to the pre-prod project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_DEV_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
```

Keep `NEXT_PUBLIC_APP_URL` and `APP_URL` as `http://localhost:3000`.

Production Supabase values stay only in Vercel. Do not put production secret keys back into `.env.local`.

Restart the dev server and confirm `/api/health` reports Supabase as `live`.

## 3. Repoint The Supabase Plugin To Pre-Prod

For day-to-day work, point Cursor at the pre-prod project:

1. Open the Supabase plugin from Cursor's plugin view.
2. Confirm you are authenticated to the organization that owns both projects.
3. Scope MCP to the pre-prod project ref for local development work.
4. Restart Cursor or reload tools if prompted.

Before any write, ask Cursor:

```text
Use Supabase MCP to list my Supabase projects and confirm which project ref the connected server is scoped to. Report the project name and ref. Do not make any changes.
```

Confirm the ref is your **pre-prod** project before approving migrations or schema changes.

When you need to make a deliberate production change (for example applying a tested migration to prod), temporarily scope MCP to the production project, confirm the ref explicitly, and switch back to pre-prod when done.

## 4. Use Stripe Test Mode Locally

Your `.env.local` should use test mode Stripe keys:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_PRO=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

The `whsec_` value comes from `stripe listen` for local webhook forwarding, as in [003-stripe-setup.md](./003-stripe-setup.md).

Live Stripe keys (`sk_live_...`, live price IDs, live webhook secrets) stay only in Vercel Production scope. Never put live keys in `.env.local`.

If your deployed app is already on live mode, your local and production Stripe configurations are fully separate — test mode locally, live mode on Vercel.

## 5. Ongoing Workflow

### Migrations

1. Apply and verify migrations on the pre-prod project first.
2. Test the app locally against pre-prod.
3. When satisfied, apply the same migration to the production project with MCP scoped to production and explicit approval.

### Types

Refresh `types/supabase.ts` from whichever project you changed:

```text
Use Supabase MCP to generate TypeScript types for my confirmed pre-prod project and update types/supabase.ts. Show me the diff before I commit it.
```

### Vercel Preview Deployments (Optional)

To keep PR previews off production data, set Preview-scoped env vars in Vercel to the pre-prod Supabase values and Stripe test mode keys. Production scope keeps the production Supabase project and live Stripe keys.

Ask Cursor:

```text
Use Vercel MCP to list environment variables for my project. Show which variables are set for Production vs Preview scope. Do not print secret values.
```

## 6. Optional: Seed Test Data

The pre-prod project is a good place for fake users, test subscriptions, and agent experiments. Do not copy production user data into pre-prod without a deliberate, privacy-safe process.

You can create test accounts through the normal signup flow on `localhost:3000`, or insert seed data with approved MCP writes against the pre-prod project only.

## MCP Safety Rules

- Confirm the project ref before any Supabase write.
- Default MCP to pre-prod for everyday local work.
- Scope to production only for deliberate, approved production changes.
- Use Stripe test mode locally; live mode only on Vercel Production.
- Do not expose secret keys in docs, commits, or chat.

## Summary Checklist

- [ ] Pre-prod Supabase project created with migrations applied.
- [ ] Pre-prod auth URLs set for `localhost:3000`.
- [ ] `.env.local` points at pre-prod Supabase and Stripe test mode.
- [ ] Vercel Production still points at production Supabase and live Stripe.
- [ ] Supabase plugin scoped to pre-prod for daily work.
- [ ] Production project auth URLs no longer include localhost (optional but recommended).
- [ ] Migration workflow: pre-prod first, then production.
