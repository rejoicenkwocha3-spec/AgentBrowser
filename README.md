# AgentBrowser

Browser infrastructure for AI agents: cloud sessions, Fetch & AI Extract APIs, API keys, usage metering and billing.
Next.js 15 · React 19 · Tailwind 4 · Supabase (Auth/Postgres/RLS) · Stripe Payment Links · optional Gemini.

```bash
npm install
cp .env.example .env.local   # fill in values
# run supabase/migrations/0001_init.sql in the Supabase SQL editor
npm run build && npm start   # or: npx next dev
```
Deployment: see [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md). Scope & limitations: [IMPLEMENTATION_CHECKLIST.md](IMPLEMENTATION_CHECKLIST.md).
