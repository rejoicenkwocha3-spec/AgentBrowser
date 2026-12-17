# Implementation checklist & known limitations

## Public site (replicated from the reference homepage screenshots)
- [x] Header with dropdowns (Platform, Solutions, Resources), Pricing, Docs, **Sign in**, **Get started** (no "demo" CTA), mobile menu
- [x] Hero (orange highlight headline, dithered pixel mountains, Get API key / Setup for agents [copies agent prompt])
- [x] Grid strip + "Use the whole web like it's an API" + pixel retro computer
- [x] "Anything you can do in a browser" — 8 illustrated cards
- [x] Industry tiles · "See what agents can do" tabbed API demo · 3-column capabilities
- [x] "100% of the web" CTA · "Don't use the web. Scale it." · banner + "Built for" stat cards · pricing teaser
- [x] Orange footer with 4 link columns
- [x] 20 content pages (Browsers, Web APIs, Runtime, Identity, 6 solutions, Templates, Changelog, Blog, Customers, Trust, Careers, Partners, About, Privacy, Terms) + Pricing, Contact, Docs
- [ ] Deep audit of non-home reference pages (blocked: the sandbox network did not allow browserbase.com; only the 7 supplied screenshots were available)

## Application
- [x] Sign-up, sign-in, sign-out, password recovery, protected routes (middleware), session cookies (Supabase SSR)
- [x] Dashboard: overview, sessions, fetch & extract, API keys, usage, billing, notifications, settings
- [x] REST API: `POST/GET /api/v1/sessions`, `POST /api/v1/sessions/:id/stop`, `POST /api/v1/fetch`, `POST /api/v1/extract`
- [x] Credits, concurrency limits per plan, usage ledger; API keys hashed (SHA-256)
- [x] SSRF-safe fetcher (private IPs, ports, redirects, size/time limits) — tested
- [x] Stripe Payment Links + signature-verified webhook; RLS on every table

## Honest limitations
- **Browser sessions are control-plane records.** No browser fleet is bundled; `connect_url` is filled only when `BROWSER_FLEET_URL` points at a CDP-compatible fleet.
- **AI extraction needs `GEMINI_API_KEY`** (not supplied). Without it the endpoint returns 503 and the dashboard says so.
- **No Search API** (no search provider supplied). **No site-credential vault** (Identity page covers account/API-key controls only).
- **Database must be migrated by you** (`supabase/migrations/0001_init.sql`); only the anon key was provided, which cannot run DDL.
- **Stripe webhook secret + service-role key are required** for upgrades/API-key auth; not yet configured.
- Payment-link billing cadence ($47/$57/$97) is assumed monthly; make sure the Stripe links match. Legal pages are drafts for counsel.
- Authenticated flows (sign-up email, dashboard actions, webhook) are untested against live Supabase until the migration is applied.
