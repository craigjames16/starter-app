# Stripe Setup

Stripe powers user-level subscriptions in the starter app. Use test mode during development.

This setup is Cursor plugin-forward. The easiest path is to install the official Stripe plugin from the Cursor marketplace as soon as your Stripe account exists. The plugin bundles the Stripe MCP server, Stripe skills, and best-practice rules so Cursor can confirm the account is in test mode, inspect existing billing objects, create the Pro plan after approval, and verify webhook-related configuration.

Without `STRIPE_SECRET_KEY`, the app runs in mock billing mode. The billing page can simulate plan changes locally so you can test gated flows before connecting Stripe.

## 1. Create Or Open A Stripe Account

1. Go to [dashboard.stripe.com](https://dashboard.stripe.com) and sign up or sign in.
2. Set your business origin country when prompted. You cannot change this after activating a live service, so choose carefully.
3. Stay in test mode for everything in this guide. New accounts start in a test environment (sandbox) where you can simulate transactions without processing real payments.
4. You do not need to verify your business or activate live payments to build and test the starter app. Business verification is only required before you charge real customers, which is covered in [004-deploy-to-vercel.md](./004-deploy-to-vercel.md).

### Optional: Use Stripe's AI Setup Assistant

The Stripe Dashboard includes a natural-language assistant that can answer setup questions and perform actions for you, such as creating products, prices, coupons, and payment links. It is a convenient alternative or complement to the MCP-driven setup below.

1. In the Stripe Dashboard, click the help icon to open the assistant drawer.
2. Confirm you are in test mode before asking it to create anything.
3. Ask it to create what the kit needs. For example:

```text
Create a product named "Pro" with a recurring monthly price of $29 USD.
```

4. Confirm the action when the assistant asks, then copy the resulting price ID (`price_...`) for `STRIPE_PRICE_PRO`.

The assistant requires confirmation before it acts. Use it in test mode only during setup. Whether you use the Dashboard assistant or Stripe MCP, the goal is the same: a test mode Pro product, a monthly price ID, and the env vars in section 4.

## 2. Install The Stripe Plugin In Cursor

The recommended way to connect Stripe is the official Stripe plugin from the Cursor marketplace. The plugin bundles the Stripe MCP server plus Stripe skills and best-practice rules in a single install.

Install one of two ways:

- Paste this command into Cursor Agent chat:

```text
/add-plugin stripe
```

- Or browse the marketplace at [cursor.com/marketplace/stripe](https://cursor.com/marketplace/stripe) and click **Install**.

After installing:

1. Open Cursor Settings.
   - macOS: `Cmd + Shift + J`
   - Windows/Linux: `Ctrl + Shift + J`
2. Go to **Tools & MCP** and confirm the Stripe MCP server appears and is enabled.
3. Complete authentication when Cursor prompts you. The Stripe MCP server uses browser-based OAuth, so you usually do not need to paste a secret key into config.
4. During OAuth consent, authorize access to your **test mode** account for setup.
5. Restart Cursor or reload MCP tools if Cursor asks you to.

Enable human confirmation for MCP tools when Cursor offers that option, and keep the connected account in test mode for initial setup.

## 3. Verify The MCP Connection

Ask Cursor:

```text
Use Stripe MCP to confirm the connected Stripe account is in test mode, list existing products and prices, and report whether a Pro monthly price already exists. Do not create or modify anything.
```

Before any write operation, confirm:

- The connected account is your Stripe account.
- The account is in test mode, not live mode.
- Cursor can list products and prices.
- Any existing price IDs are reported before creating new ones.

## 4. Get Stripe API Values For The App

MCP connects Cursor to Stripe. The Next.js app still needs its own server-side Stripe credentials in `.env.local`.

Once MCP is connected, ask Cursor:

```text
Use Stripe MCP to confirm the connected Stripe account is in test mode and tell me which env vars I still need for local billing in .env.local. Do not print any secret keys.
```

You can also find these values manually in Stripe Dashboard under Developers and API keys.

| What you need | Env variable | Browser safe? | How to get it |
| --- | --- | --- | --- |
| Secret key | `STRIPE_SECRET_KEY` | No | Stripe dashboard only (see below); server-side only |
| Pro price ID | `STRIPE_PRICE_PRO` | Yes | MCP or Stripe dashboard after product setup |
| Webhook signing secret | `STRIPE_WEBHOOK_SECRET` | No | Stripe CLI for local dev; dashboard for deployed app |

### Retrieve The Secret Key

The Stripe MCP **cannot** return your secret key. The MCP authenticates over OAuth (or a separate restricted key) and exposes no tool that reads `sk_...`/`rk_...` values, so asking Cursor to "get the secret key" will not work by design. You must copy it from the dashboard yourself.

1. Open the Stripe Dashboard and confirm you are in **test mode** (the toggle near the top right should show "Test mode").
2. Go to **Developers → API keys**, or open the API keys page directly:
   `https://dashboard.stripe.com/test/apikeys`
3. Under **Standard keys**, find the **Secret key** row. It starts with `sk_test_` in test mode.
4. Click **Reveal test key**, then copy the value.
5. Paste it into `.env.local` as `STRIPE_SECRET_KEY` (see below). Do not paste it into chat, commits, or `.env.example`.

Prefer a [restricted API key](https://docs.stripe.com/keys/restricted-api-keys) (`rk_test_...`) if you want to limit scope. Create one under **API keys → Create restricted key** with write access to Products, Prices, Checkout Sessions, Customers, Billing Portal, and Webhooks.

If you ever expose a secret key, click **Roll key** on the API keys page to revoke and replace it immediately.

After adding the key, you can ask Cursor to confirm it is populated without revealing the value:

```text
Confirm whether STRIPE_SECRET_KEY is set (non-empty) in .env.local. Do not print the value.
```

Add values to `.env.local`:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_PRO=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

The current app does not require a public Stripe publishable key because Checkout Sessions are created server-side.

Use test mode keys in `.env.local` for local development. Live mode keys belong only in Vercel when you are ready to charge real customers — see [004-deploy-to-vercel.md](./004-deploy-to-vercel.md).

## 5. Create The Pro Product And Price With MCP

The app reads the Pro price ID from `STRIPE_PRICE_PRO` in `config/billing.ts`.

Recommended MCP flow:

1. Ask Cursor to inspect existing products and prices in test mode.
2. Ask Cursor to summarize the Pro product and monthly price it will create.
3. Approve the write only after confirming the account is test mode.
4. Ask Cursor to add the returned `price_...` ID to `.env.local` as `STRIPE_PRICE_PRO`.
5. Re-list products and prices to verify the result.

Use this prompt:

```text
Use Stripe MCP to set up billing for the Cursor Ship Kit starter app in my confirmed Stripe test account.

Before making changes:
1. Confirm the account is in test mode.
2. List existing products and prices.
3. If a suitable Pro monthly price already exists, report its price ID and stop.
4. If not, summarize the product and price you will create for the Pro plan.
5. Ask for approval before creating anything.

After approval:
1. Create a product named "Pro" with a recurring monthly price that matches the kit's Pro plan.
2. Tell me the price ID to set as STRIPE_PRICE_PRO in .env.local.
3. Verify the product and price exist in test mode.
4. Report what changed.
```

The agent should not create products or prices until it has confirmed test mode and received approval.

## 6. Configure Local Webhook Forwarding

Local webhook delivery still uses the Stripe CLI. MCP can help verify configuration later, but it does not replace local forwarding during development.

### Install The Stripe CLI

Pick the option that matches your machine. Skip this if `stripe --version` already prints a version.

- macOS (Homebrew):

```bash
brew install stripe/stripe-cli/stripe
```

- Windows (Scoop):

```bash
scoop bucket add stripe https://github.com/stripe/scoop-stripe-cli.git
scoop install stripe
```

- Linux (Debian/Ubuntu, APT):

```bash
curl -s https://packages.stripe.dev/api/security/keypair/stripe-cli-gpg/public | gpg --dearmor | sudo tee /usr/share/keyrings/stripe.gpg >/dev/null
echo "deb [signed-by=/usr/share/keyrings/stripe.gpg] https://packages.stripe.dev/stripe-cli-debian-local stable main" | sudo tee /etc/apt/sources.list.d/stripe.list
sudo apt update && sudo apt install stripe
```

Other platforms (including binary downloads) are covered in the [Stripe CLI install docs](https://docs.stripe.com/stripe-cli#install).

Prefer to let Cursor do it? Paste this prompt into Cursor Agent chat:

```text
Install the Stripe CLI on my machine. First run `stripe --version` to check whether it is already installed; if it is, stop and report the version. Otherwise detect my OS and package manager and install the Stripe CLI using the appropriate command (Homebrew on macOS, Scoop on Windows, the official APT repo on Debian/Ubuntu). Show me each command before running it, do not install anything outside the Stripe CLI, and after installing run `stripe --version` to confirm success.
```

After installing, authenticate the CLI with your test account once:

```bash
stripe login
```

This opens a browser to authorize the CLI. Confirm you are pairing it with your **test mode** account.

### Forward Webhooks Locally

Then run:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the signing secret into `.env.local`:

```env
STRIPE_WEBHOOK_SECRET=whsec_...
```

Keep this CLI session running while testing checkout and subscription sync locally.

## 7. Required Webhook Events

The webhook route verifies signatures and syncs subscription state. The app handles these events:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`

For local development, the Stripe CLI forwards events to your app. When you deploy, configure a dashboard webhook endpoint in [004-deploy-to-vercel.md](./004-deploy-to-vercel.md).

After local forwarding is running, ask Cursor:

```text
Use Stripe MCP to confirm my Stripe test account is ready for local webhook testing. Do not create a dashboard webhook endpoint yet. Tell me whether I still need to run stripe listen locally for development.
```

## 8. Enable Customer Portal

The billing page uses the Stripe Customer Portal for manage-subscription actions.

Ask Cursor:

```text
Use Stripe MCP to check whether the Stripe Customer Portal is enabled in test mode for my confirmed account. If it is not enabled, tell me exactly what needs to be changed in the Stripe dashboard. Do not make live-mode changes.
```

You can also enable the portal manually in Stripe test mode under Billing and Customer portal.

## 9. How Billing Works In The App

- `POST /api/stripe/checkout` creates a Checkout Session.
- `POST /api/stripe/portal` opens the Customer Portal.
- `POST /api/stripe/webhook` verifies Stripe signatures and syncs local state.
- `billing_customers` maps app users to Stripe customers.
- `subscriptions` stores local subscription state synced from Stripe.
- Entitlement helpers gate paid features from server-side code.

## 10. Verify

- Restart the dev server after updating `.env.local`.
- Visit `/api/health` and confirm Stripe reports `live`.
- Sign in and open `/billing`.
- Click the upgrade action and confirm Stripe Checkout opens.
- Complete checkout with a Stripe test card.
- Confirm the webhook updates the local subscription row.
- Confirm the billing page shows the active subscription or portal action.

## MCP Safety Rules

- Use test mode during initial setup.
- Confirm the connected account is test mode before any write.
- Do not create products, prices, refunds, or subscription changes without approval.
- Do not connect live mode MCP unless you are going live.
- Do not expose `STRIPE_SECRET_KEY` or `STRIPE_WEBHOOK_SECRET` in docs, commits, or chat.
- Keep MCP credentials separate from app env vars when using OAuth, but still add `STRIPE_SECRET_KEY` to `.env.local` for the app itself.
