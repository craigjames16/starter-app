# Starter App

Next.js App Router SaaS skeleton for Cursor Ship Kit.

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Mock mode

The app runs without Supabase or Stripe keys. Each service reports `mock` in the health endpoint until configured:

```bash
curl http://localhost:3000/api/health
```

When Supabase keys are missing, auth pages show a setup banner and protected routes redirect to login.

## Supabase migrations

Apply the solo-user schema from `supabase/migrations/`:

```bash
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

Then regenerate types:

```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_REF > types/supabase.ts
```

See kit `docs/002-supabase-setup.md` for full setup.

## Auth routes

| Route | Purpose |
|-------|---------|
| `/signup` | Create account |
| `/login` | Sign in |
| `/forgot-password` | Request reset email |
| `/reset-password` | Set new password (requires session) |
| `/auth/callback` | Supabase auth redirect — exchanges `code` for a session |

Auth emails (signup confirmation and password reset) are sent by Supabase using the default `{{ .ConfirmationURL }}` templates. Configure Site URL and redirect URLs in the Supabase dashboard — see kit `docs/002-supabase-setup.md`.

Protected app routes (`/dashboard`, `/account`, etc.) require authentication via `(app)/layout.tsx` and middleware.

## Admin routes

Admin routes require the `admin` role via `(admin)/layout.tsx` and `requireAdmin()`. Cross-user reads and role changes use the Supabase admin client (`SUPABASE_SECRET_KEY`).

| Route | Purpose |
|-------|---------|
| `/admin` | Overview metrics and audit feed |
| `/admin/users` | Searchable user list |
| `/admin/users/[id]` | Profile, subscription, role management |
| `/admin/usage` | Usage event aggregates |

Set `ADMIN_BOOTSTRAP_EMAIL` to promote the first admin on signup.

## Marketing routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page |
| `/pricing` | Plan comparison from `config/billing.ts` |
| `/about` | Product overview |
| `/contact` | Contact form → `contact_messages` table |
| `/privacy`, `/terms` | Legal placeholders — replace before launch |

## Config files

| File | Purpose |
|------|---------|
| `config/site.ts` | Name, support email, FAQ, legal placeholders |
| `config/billing.ts` | Plans, Stripe price IDs, and the plan → feature map |
| `config/navigation.ts` | Marketing, app, admin, and legal nav |

## Environment variables

Copy `.env.example` to `.env.local` and fill in values as you connect services. Provider-specific values are covered in `docs/002-supabase-setup.md`, `docs/003-stripe-setup.md`, and `docs/004-deploy-to-vercel.md`.

## Project structure

```
app/           # Routes (marketing, auth, app, admin, api)
components/    # UI and domain components
config/        # Site, billing, navigation config
lib/           # Server utilities (env, auth, billing, stripe, admin, etc.)
types/         # Shared TypeScript types
supabase/      # Migrations (Phase 2+)
```

## Cursor rules

Project rules are maintained at the kit root in `cursor-rules/` and mirrored here in `.cursor/rules/`.

If you edit a root rule, make the same change in the starter app mirror until you add your own sync script.
