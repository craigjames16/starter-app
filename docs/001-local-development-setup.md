# Local Development Setup

Start here after reading [000-starting-guide.md](./000-starting-guide.md).

This doc gets the starter app running on your machine before you connect real services. The app supports mock mode, so you can open it, explore the pages, and confirm the local setup works before adding Supabase, Stripe, or MCP.

The docs are meant to be followed in order:

1. **Local development**: run the app on your machine in mock mode.
2. **Supabase setup**: connect login, users, database, RLS, auth emails, and Supabase MCP.
3. **Stripe setup**: connect test-mode billing, checkout, webhooks, and Stripe MCP.
4. **Deploy to Vercel**: take your app live using the same Supabase project.
5. **(Bonus) Pre-prod environment**: later, separate local development from production when you have real users.

Get everything working locally in mock mode and Stripe test mode before deploying.

## Prerequisites

You need Node.js 20+, npm (included with Node.js), Git, and Cursor or another editor.

Paste this into Cursor first:

```text
Help me install the prerequisites for this project: Node.js 20 or newer, npm, and Git. First check my operating system and whether these tools are already installed by running node --version, npm --version, and git --version. If anything is missing, recommend the safest install path for my system. Do not install anything until you show me the commands and I approve them.
```

`node --version` should print version 20 or newer. The app enforces this via `engines` in `package.json` and `.nvmrc`.

Install prerequisites manually

1. Install **Node.js LTS** from [nodejs.org](https://nodejs.org/). The installer includes `npm`.
2. Install **Git** from [git-scm.com/downloads](https://git-scm.com/downloads).
3. Restart your terminal after installing both tools.

Confirm the tools are available:

```bash
node --version
npm --version
git --version
```

Open the `starter-app` folder in Cursor before continuing. Cursor should see `.cursor/rules/` in the project root so the kit rules apply automatically. Paths like `.env.local` and `supabase/migrations/` refer to the app root.

## First Run

From the `starter-app` folder:

```bash
npm install
npm run dev
```

`npm run dev` creates `.env.local` from `.env.example` automatically on first run if the file does not exist yet. You will fill in provider values in the Supabase and Stripe docs. Never commit `.env.local`. Restart the dev server after changing env vars. Values are validated in `lib/env/`.

Open `http://localhost:3000`.

## Verify Setup

You are ready for the next doc when:

1. The app loads at `http://localhost:3000`.
2. `http://localhost:3000/api/health` reports services in `mock` mode.

Mock mode is expected on the first run. It lets you explore the app before connecting providers:

- Auth pages render before Supabase keys are configured.
- Billing can use a local mock toggle before Stripe is configured.

## Useful Scripts


| Command             | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Start the dev server (creates `.env.local` on first run) |
| `npm run build`     | Build for production                                     |
| `npm run start`     | Start the production build                               |
| `npm run lint`      | Run ESLint                                               |
| `npm run typecheck` | Run TypeScript checks                                    |


## Next Step

Go to [002-supabase-setup.md](./002-supabase-setup.md) to connect login, users, and the database.