# Supabase Setup

Supabase provides authentication, Postgres, Row Level Security, and server-side admin operations for the starter app.

This setup is Cursor plugin-forward. The easiest path is to install the official Supabase plugin in Cursor as soon as your Supabase account exists, then use the bundled Supabase MCP for project inspection, migrations, and verification. The plugin lets Cursor confirm the target project, read the local SQL files, apply them in order after approval, and verify the result.

You will use one Supabase project for local development and your deployed app. Pick a real project name and a region close to your eventual users.

## 1. Create Your Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard).
2. Create a new project.
3. Choose an organization, project name, database password, and region.
4. Save the database password somewhere secure.
5. Wait for provisioning to finish.

## 2. Install The Supabase Plugin In Cursor

Use Cursor's Supabase plugin path. It uses browser-based OAuth during setup, so you usually do not need to create a personal access token manually.

Recommended setup:

1. Paste this command into Cursor Agent chat:

```text
/add-plugin supabase
```

2. Complete the browser-based Supabase OAuth flow when Cursor prompts you.
3. Choose the organization that contains your project.
4. Confirm the Supabase plugin shows as installed and connected.
5. Restart Cursor or reload tools if Cursor asks you to.

Approve migration writes explicitly and confirm the target project before any write.

## 3. Verify The MCP Connection

Ask Cursor:

```text
Use Supabase MCP to list my Supabase projects and identify the project ref for my Cursor Ship Kit project. Do not make any changes.
```

Before any write operation, confirm:

- The connected organization is correct.
- The project ref matches the project you created for this app.
- Cursor can list tables or inspect the schema.

## 4. Get Supabase API Values

Once MCP is connected, ask Cursor:

```text
Use Supabase MCP to get the project URL and publishable key for my confirmed project. Do not expose or print any secret keys.
```

You can also find these values manually in Supabase Project Settings.

| What you need | Env variable | Browser safe? | How to get it |
| --- | --- | --- | --- |
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` | Yes | MCP `get_project_url` or Supabase dashboard |
| Publishable key | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | MCP `get_publishable_keys` or Supabase dashboard |
| Secret key | `SUPABASE_SECRET_KEY` | No | Supabase dashboard only; keep server-side |

Add values to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
```

For signup, login, and protected routes you only need the project URL and publishable key. The secret key is needed for server-side admin operations, webhooks, and admin pages.

## 5. Configure Auth URLs And Email

In Supabase Dashboard, open **Authentication → URL Configuration**.

For local development:

| Setting | Value |
| --- | --- |
| Site URL | `http://localhost:3000` |
| Redirect URL | `http://localhost:3000/auth/callback` |
| Redirect URL | `http://localhost:3000/**` |

After you deploy, add your deployed domain to the redirect allow-list and update Site URL. See [004-deploy-to-vercel.md](./004-deploy-to-vercel.md). If you later split local and production databases, see [005-bonus-preprod-environment.md](./005-bonus-preprod-environment.md).

MCP helps with database setup, but URL configuration is easiest to do manually in the Supabase dashboard.

### Auth emails use Supabase defaults

The starter app does **not** send auth emails itself. Supabase sends signup confirmation and password reset emails using its built-in templates.

Leave the default `{{ .ConfirmationURL }}` link in **Authentication → Emails → Templates**. When a user clicks the link:

1. Supabase verifies the token.
2. Supabase redirects to your app at `/auth/callback?code=...`.
3. The app exchanges the `code` for a session and redirects to `/dashboard` or `/reset-password`.

No custom email templates or Send Email hooks are required.

To customize the email copy or sender address, edit the templates or configure custom SMTP under **Authentication → Emails** in the Supabase dashboard.

## 6. Apply Database Migrations With MCP

Migrations live in `supabase/migrations/`:

- `001_initial_schema.sql`
- `002_rls_policies.sql`
- `003_seed_roles.sql`
- `004_functions_and_triggers.sql`

Recommended MCP flow:

1. Ask Cursor to inspect the connected Supabase project and confirm the project ref.
2. Ask Cursor to read the four local migration files in order.
3. Ask Cursor to summarize the SQL changes before applying anything.
4. Approve the MCP migration only after confirming the target project is correct.
5. Apply the migrations in order using Supabase MCP.
6. Re-list tables, functions, triggers, and RLS policies to verify the schema.

Use this prompt:

```text
Use Supabase MCP to set up the Cursor Ship Kit database in my confirmed project.

Before making changes:
1. Confirm the project ref.
2. Read the migration files in supabase/migrations/.
3. Summarize what each migration will do.
4. Ask for approval before applying anything.

After approval:
1. Apply the migrations in order.
2. Verify the expected tables, functions, triggers, and RLS policies exist.
3. Report what changed.
```

The agent should not apply migrations until it has shown the target project and summarized the SQL.

## 7. Database Model

The starter uses a solo-user SaaS model. The database includes foundations for:

- `profiles`
- `subscriptions`
- `billing_customers`
- `contact_messages`
- `admin_audit_events`
- Role and admin support
- Auth helper functions and triggers

If you add organization or team support later, treat it as a product extension rather than assuming the v1 app is already multi-tenant.

## 8. Refresh Types With MCP

The kit ships with `types/supabase.ts`. For the initial setup, you can use the included file.

After schema changes, ask Cursor to refresh `types/supabase.ts` from your connected project using Supabase MCP:

```text
Use Supabase MCP to generate TypeScript types for my confirmed project and update types/supabase.ts. Show me the diff before I commit it.
```

Review the diff before committing type changes.

## 9. Verify

- Restart the dev server.
- Visit `/api/health` and confirm Supabase reports `live`.
- Sign up at `/signup`.
- Confirm the user exists in Supabase Auth.
- Confirm the profile row was created.
- Confirm `/dashboard` is blocked when logged out and available when logged in.
- Submit `/contact` and confirm a `contact_messages` row exists.

## MCP Safety Rules

- Confirm the project ref before any write.
- Scope MCP to `project_ref` where possible.
- Use read-only mode for inspection-only sessions.
- Do not apply migrations until Cursor has summarized the SQL and you have approved the write.
- Do not expose Supabase secret keys or access tokens in docs, commits, or chat.
