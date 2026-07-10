# Deploy to Vercel

This guide takes your app from local setup to a live deployment on Vercel.

It assumes you have already run the app locally and connected Supabase and Stripe in test mode using [002-supabase-setup.md](./002-supabase-setup.md) and [003-stripe-setup.md](./003-stripe-setup.md). You deploy the **same** Supabase project you have been using locally. Your Stripe keys can stay in test mode for the first deploy so you can verify checkout on the live URL before charging real customers.

Work through the steps in order. Some steps depend on values produced by earlier steps (for example, your webhook endpoint needs the deployed URL).

## What Changes At Deploy Time

| What | Local | Deployed (Vercel) |
| --- | --- | --- |
| Supabase project | Your project | Same project |
| Supabase keys | `.env.local` | Same values in Vercel |
| App URL | `http://localhost:3000` | Your `*.vercel.app` or custom domain |
| Stripe mode | Test mode | Test mode first; live mode when ready |
| Stripe webhook | Stripe CLI (`stripe listen`) | Dashboard webhook endpoint |

After you deploy, local development still writes to the same Supabase database as your live app. Once you have real users, consider [005-bonus-preprod-environment.md](./005-bonus-preprod-environment.md) to separate local development from production.

## 1. Install The Vercel Plugin In Cursor

The recommended way to work with Vercel from Cursor is the official Vercel plugin. It bundles platform knowledge, slash commands, and the Vercel MCP server in one install — similar to how the Stripe plugin works in [003-stripe-setup.md](./003-stripe-setup.md).

Install one of two ways:

- Paste this command into Cursor Agent chat:

```text
/add-plugin vercel
```

- Or browse the marketplace at [cursor.com/marketplace/vercel](https://cursor.com/marketplace/vercel) and click **Install**.

After installing:

1. Open Cursor Settings.
   - macOS: `Cmd + Shift + J`
   - Windows/Linux: `Ctrl + Shift + J`
2. Go to **Tools & MCP** and confirm the Vercel MCP server appears and is enabled.
3. Complete the browser-based OAuth login when Cursor prompts you (`Needs login` until you authorize).
4. Confirm the connected team is the one that will own your Vercel project.

The plugin adds slash commands you will use later:

| Command | Purpose |
| --- | --- |
| `/vercel-plugin:env` | List, add, pull, remove, and diff environment variables |
| `/vercel-plugin:deploy` | Deploy to preview or production |
| `/vercel-plugin:status` | View project status and recent deployments |
| `/vercel-plugin:bootstrap` | Link project, provision env vars, and first-time setup |

You should already have the Supabase and Stripe plugins/MCP servers from local setup. All three work together in the env-var flow in step 4.

## 2. Push Your App To GitHub

Vercel deploys from a Git repository. Before you connect the project, push your app to its own GitHub repository. The app folder already includes Git with one initial commit and a `.gitignore` that excludes local-only files such as `.env.local`.

Paste this into Cursor:

```text
Help me connect my app to my own GitHub repository and push it. Ask me for the empty GitHub repository URL first. Before changing anything, show me the exact commands you will run. After I approve, add the GitHub remote and push main. Do not print or commit secret values.
```

Push to GitHub manually

1. Create a new **empty** repository on [github.com/new](https://github.com/new). Do not add a README, `.gitignore`, or license because the app already has those locally.
2. From your app folder, add your GitHub remote and push:

```bash
cd /path/to/starter-app
git remote add origin https://github.com/YOUR_ORG/YOUR_REPO.git
git branch -M main
git push -u origin main
```

3. Refresh GitHub and confirm your app files appear.

Troubleshooting Git push and remote setup

Use your repository's HTTPS or SSH URL. If `git remote add origin` fails because an `origin` already exists, run `git remote -v` to inspect it. If it points at the wrong repo, replace it:

```bash
git remote set-url origin https://github.com/YOUR_ORG/YOUR_REPO.git
```

If the push is rejected because the remote has commits, create a fresh empty repo instead of merging. For auth failures, use a [personal access token](https://github.com/settings/tokens) or `gh auth login` for HTTPS, or confirm your SSH key is registered with GitHub.

## 3. Connect The Repo To Vercel

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import the GitHub repository you pushed in step 2.
3. Keep **Root Directory** as the repository root unless your app lives in a nested folder.
4. Keep the **Next.js** framework preset.
5. Keep the default install and build commands unless you changed the app.
6. Create the project but hold off on a production deploy until env vars are set in step 4.

Then link the project locally so the Vercel plugin and CLI know which project to target:

```bash
cd /path/to/starter-app
vercel link
```

Follow the prompts to select your team and the project you just imported. This creates `.vercel/project.json` in your app folder. The included `.gitignore` excludes `.vercel`.

Alternatively, ask Cursor:

```text
Use the Vercel plugin to link my app folder to my Vercel project. Confirm the project name and root directory before running vercel link.
```

## 4. Set Environment Variables On Vercel

Copy your Supabase values from `.env.local` — they are the same on Vercel. Update the app URLs for your deployed domain. You can deploy with Stripe test-mode keys first and switch to live mode later in step 7.

### What MCP Can And Cannot Fetch

| Variable | Source |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Same as `.env.local`, or Supabase MCP `get_project_url` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Same as `.env.local`, or Supabase MCP `get_publishable_keys` |
| `STRIPE_PRICE_PRO` | Same test-mode price from `.env.local` for first deploy; live price later |
| `SUPABASE_SECRET_KEY` | Same as `.env.local` — Supabase dashboard only; MCP must not expose this |
| `STRIPE_SECRET_KEY` | Test key from `.env.local` for first deploy; live key later — MCP cannot return secret keys (see [003-stripe-setup.md](./003-stripe-setup.md)) |
| `STRIPE_WEBHOOK_SECRET` | Stripe dashboard, after step 6 |
| `NEXT_PUBLIC_APP_URL`, `APP_URL` | Your `*.vercel.app` URL or custom domain |
| `APP_ENV` | Set to `production` |
| `ADMIN_BOOTSTRAP_EMAIL` | Your choice |

Have secret keys ready before running the prompt below. The agent will ask you to confirm or provide them without echoing them back.

### MCP-Assisted Env Setup Prompt

Run this after steps 1–3 are complete:

```text
Set environment variables for my Cursor Ship Kit app on Vercel.

Before making changes:
1. Use Vercel MCP to list teams and projects and confirm the linked app project.
2. Use Supabase MCP to confirm the project URL and publishable key match my .env.local values. Do not expose or print secret keys.
3. Summarize every env var from .env.example that the deployed app needs, and mark each as "same as .env.local", "fetch via MCP", "I must provide", or "set after deploy".

Then set variables on the Vercel project using /vercel-plugin:env or vercel env add with Production scope:
- NEXT_PUBLIC_APP_URL and APP_URL (use my Vercel URL or custom domain)
- APP_ENV=production
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
- STRIPE_SECRET_KEY (test mode for first deploy)
- STRIPE_PRICE_PRO (test mode price for first deploy)

For server-only secrets (SUPABASE_SECRET_KEY), ask me to confirm each is ready and add them via vercel env add without printing the values. Use encrypted type for secrets.

When done, run /vercel-plugin:env list (or vercel env ls) and show which Production variables are set vs still missing. Do not print secret values.
```

### Dashboard Option

You can also add the variables in **Project Settings → Environment Variables** using the table above and `.env.example` as a checklist. Use the **Production** scope.

At minimum for your first deploy:

```env
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
APP_URL=https://your-app.vercel.app
APP_ENV=production
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_PRO=price_...
```

Use your real Vercel URL or custom domain for `NEXT_PUBLIC_APP_URL` and `APP_URL`. Update both after attaching a custom domain.

## 5. First Deploy

Deploy with the plugin or MCP:

```text
/vercel-plugin:deploy prod
```

Or ask Cursor:

```text
Use Vercel MCP to deploy my app to production. After deploy, report the production URL.
```

Open the deployment URL and note it — you need it for step 6.

Quick checks:

- Public pages load (`/`, `/pricing`).
- `/api/health` responds. Configured services should report `live`.
- Auth pages render.
- No server-only secrets are exposed to the browser.

If the build fails, ask Cursor to inspect deployment build logs via Vercel MCP. The most common cause is a missing or mis-scoped environment variable.

## 6. Wire The Deployed URL Back Into Supabase And Stripe

Now that you have a live URL, finish the parts that depend on it.

### Supabase Auth URLs

In your Supabase project under **Authentication → URL Configuration**:

| Setting | Value |
| --- | --- |
| Site URL | `https://yourdomain.com` (or your `*.vercel.app` URL) |
| Redirect URL | `https://yourdomain.com/auth/callback` |
| Redirect URL | `https://yourdomain.com/**` |
| Redirect URL | `http://localhost:3000/auth/callback` (keep for local dev) |
| Redirect URL | `http://localhost:3000/**` (keep for local dev) |

Site URL can only hold one value, so set it to your deployed domain. Keep the localhost redirect URLs in the allow-list so you can still develop locally against the same database.

If you used a `*.vercel.app` URL temporarily, update Site URL when you attach a custom domain.

Confirm auth emails (signup confirmation, password reset) deliver on the deployed URL. To customize copy or sender, configure templates or custom SMTP under **Authentication → Emails**.

### Stripe Webhook (Test Mode For First Deploy)

In Stripe **test mode**, create a webhook endpoint pointing at your deployed app:

```text
https://yourdomain.com/api/stripe/webhook
```

Subscribe it to:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`

Copy the signing secret (`whsec_...`) and add it to Vercel:

```text
Use /vercel-plugin:env or vercel env add to set STRIPE_WEBHOOK_SECRET for Production on my linked Vercel project. I will provide the whsec_ value when asked — do not print it back.
```

Then redeploy:

```text
/vercel-plugin:deploy prod
```

You can keep using `stripe listen` locally for local webhook testing. The dashboard webhook serves your deployed app.

## 7. Go Live With Stripe (When Ready)

Skip this step until you are ready to charge real customers. You can run the deployed app with test-mode Stripe keys and verify checkout with test cards first.

Live mode is a fresh slate within your Stripe account: products, prices, keys, and webhooks created in test mode do not exist in live mode, so you recreate them.

1. In [dashboard.stripe.com](https://dashboard.stripe.com), complete business verification / activation. You cannot accept real payments until your account is activated.
2. Switch the dashboard to **live mode**.
3. Recreate the Pro product and a monthly price in live mode. You can use Stripe MCP, the dashboard AI assistant, or manual clicks, exactly as in [003-stripe-setup.md](./003-stripe-setup.md). Capture the live `price_...` ID for `STRIPE_PRICE_PRO`.
4. Enable the Stripe Customer Portal in **live mode** (it is configured separately from test mode).
5. From **Developers → API keys** in live mode, copy the live secret key (`sk_live_...`, or a restricted `rk_live_...`) for `STRIPE_SECRET_KEY`.
6. Create a **live mode** webhook endpoint at `https://yourdomain.com/api/stripe/webhook` with the same events as step 6. Copy the live `whsec_...` for `STRIPE_WEBHOOK_SECRET`.
7. Update `STRIPE_SECRET_KEY`, `STRIPE_PRICE_PRO`, and `STRIPE_WEBHOOK_SECRET` in Vercel Production scope. Redeploy.

If you use Stripe MCP for live changes, confirm the connected account is in **live mode** before any write:

```text
Use Stripe MCP against my LIVE Stripe account. First confirm the account is in live mode.
List existing live products and prices. If a suitable Pro monthly price exists, report its ID and stop.
Otherwise summarize the Pro product and monthly price you will create, and ask for approval before creating anything.
```

Do not reuse test mode price IDs on your live deployment.

## 8. Deployed Smoke Test

Run the same local smoke checks against the deployed URL instead of `localhost`:

- Sign up and confirm the confirmation email arrives.
- Complete checkout (test card if still in test mode; small real charge if live).
- Confirm the webhook updates the subscription row.
- Confirm paid gates react to subscription state.
- Confirm non-admin users cannot reach `/admin`.

If you went live with Stripe, run one low-risk real billing test, confirm the webhook updates the subscription, then refund or cancel if appropriate.

## Final Safety Checklist

- [ ] Repo pushed to its own origin with `.env.local` and secrets excluded.
- [ ] Vercel plugin installed and project linked locally.
- [ ] Secrets live only in Vercel (or a secure secret store), never in the repo.
- [ ] Migrations applied and RLS reviewed on your Supabase project.
- [ ] Supabase auth URLs include both deployed domain and localhost redirects.
- [ ] Stripe webhook configured for the deployed URL.
- [ ] Live Stripe keys and webhook set in Vercel when charging real customers.
- [ ] Admin access is intentional and `ADMIN_BOOTSTRAP_EMAIL` is correct if used.
- [ ] `NEXT_PUBLIC_APP_URL` and `APP_URL` match the real deployed domain.
- [ ] Legal pages replaced with real legal copy.
- [ ] Pricing copy matches your Stripe prices.
- [ ] Deployed smoke test passes.

## After Launch

Local development still shares the production Supabase database. If that becomes a problem once you have real users, follow [005-bonus-preprod-environment.md](./005-bonus-preprod-environment.md) to set up a separate pre-prod environment.
