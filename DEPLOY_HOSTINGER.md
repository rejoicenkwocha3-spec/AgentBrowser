# Deploying AgentBrowser on Hostinger (Node.js Web App)

Requires a Hostinger plan with **Node.js Web Apps** (Business / Cloud, or a VPS). Shared "Premium" plans cannot run Next.js.

## 1. One-time Supabase setup
1. Supabase Dashboard → **SQL Editor** → paste `supabase/migrations/0001_init.sql` → Run.
2. **Authentication → URL Configuration**: set *Site URL* to your domain and add `https://your-domain.com/auth/callback` to *Redirect URLs*.
3. **Project Settings → API**: copy the **service_role** key (server-only).

## 2. Create the app on Hostinger
1. hPanel → **Websites → Add website → Node.js Apps → Import Git repository** → `rejoicenkwocha3-spec/AgentBrowser`.
2. Framework: **Next.js** (or "Other"). Node version: **20 or 22**.
3. Build command: `npm install && npm run build`
4. Start command: `npm start` (runs `node server.js`, which binds to Hostinger's injected `PORT`). Entry file: `server.js`.
5. Add the environment variables below (hPanel → Node.js app → *Environment variables*), then deploy.
6. Point your domain at the app and enable the free SSL certificate.

## 3. Environment variables
See `.env.example`. Required: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
`NEXT_PUBLIC_*` values are inlined **at build time** — set them before building and rebuild after changing them.

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL | yes |
| `NEXT_PUBLIC_SUPABASE_URL` / `_ANON_KEY` | Auth + DB (browser-safe) | yes |
| `SUPABASE_SERVICE_ROLE_KEY` | API-key auth, usage ledger, Stripe webhook (server only) | yes for API + billing |
| `STRIPE_WEBHOOK_SECRET` | Verifies payment confirmations | yes for paid plans |
| `NEXT_PUBLIC_STRIPE_LINK_*` | Payment Links (defaults to the test links provided) | no |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Enables AI extraction | optional |
| `BROWSER_FLEET_URL` | Real browser fleet for session `connect_url` | optional |

## 4. Stripe webhook (required for upgrades to take effect)
Stripe Dashboard → Developers → Webhooks → **Add endpoint** `https://your-domain.com/api/stripe/webhook`, event `checkout.session.completed`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
Upgrades are applied **only** from this signature-verified event, never from the redirect. The user is matched by `client_reference_id` (added automatically by the pricing/billing buttons) or, as fallback, by the checkout email.
Plans are mapped from the paid amount: $47 → Starter, $57 → Growth, $97 → Scale (`lib/plans.ts`).

## 5. Smoke test
Sign up → confirm email → `/dashboard` → create API key → `curl -X POST https://your-domain.com/api/v1/fetch -H "Authorization: Bearer ab_live_…" -H "content-type: application/json" -d '{"url":"https://example.com"}'`.

## Local run
`npm install && cp .env.example .env.local` (fill values) `&& npm run build && npm start`
