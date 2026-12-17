export type Block =
  | { type: "features"; title: string; hl?: string; items: { t: string; d: string }[]; cols?: 2 | 3 | 4 }
  | { type: "split"; title: string; hl?: string; body: string[]; bullets?: string[]; art?: "computer" | "mountain" }
  | { type: "steps"; title: string; items: { t: string; d: string }[] }
  | { type: "code"; title: string; body: string; code: string }
  | { type: "list"; title: string; rows: { t: string; d: string; tag?: string }[] }
  | { type: "stats"; title: string; items: { v: string; l: string; bg: string }[] }
  | { type: "faq"; title: string; items: { q: string; a: string }[] };

export type PageDef = { path: string; eyebrow: string; title: string; hl: string; sub: string; blocks: Block[]; nav?: string };

export const NAV = [
  { label: "Platform", items: [
    { label: "Browsers", href: "/browsers", d: "Cloud browsers for your agent to use the web" },
    { label: "Agents", href: "/agents", d: "Managed browser agents from a prompt · soon" },
    { label: "Search", href: "/search", d: "Find relevant sites from one query · soon" },
    { label: "Fetch", href: "/fetch", d: "Retrieve and extract page data as JSON" },
    { label: "Runtime", href: "/runtime", d: "Sandboxed logic next to the browser" },
    { label: "Identity", href: "/identity", d: "Scoped keys and authenticated access" },
    { label: "Models", href: "/models", d: "One key for any model · soon" },
    { label: "Observability", href: "/observability", d: "Run history, usage and replays" },
  ] },
  { label: "Solutions", items: [
    { label: "Browser Agents", href: "/use-cases/browser-agents", d: "Power agents across logins, forms and portals" },
    { label: "Web Data Extraction", href: "/use-cases/web-data-extraction", d: "Get data from sites with no API" },
    { label: "Records Verification", href: "/use-cases/records-verification", d: "Check KYB, background and title at the source" },
    { label: "Portal Filings", href: "/use-cases/portal-filings", d: "File, pay and submit at scale" },
    { label: "Document Retrieval", href: "/use-cases/document-retrieval", d: "Collect receipts and statements from portals" },
    { label: "Data Migration", href: "/use-cases/data-migration", d: "Import a customer's data from the system they leave" },
    { label: "Permissioned Data Access", href: "/use-cases/permissioned-data-access", d: "Access accounts your users authorize" },
    { label: "AI Assistants", href: "/use-cases/ai-assistants", d: "Agents that act on behalf of your users" },
    { label: "All use cases", href: "/use-cases", d: "Browse every workflow" },
    { label: "AI & Agent Platforms", href: "/industry/ai", d: "Industry" },
    { label: "Healthcare", href: "/industry/healthcare", d: "Industry" },
    { label: "Fintech", href: "/industry/fintech", d: "Industry" },
    { label: "GTM", href: "/industry/gtm", d: "Industry" },
    { label: "Legal", href: "/industry/legal", d: "Industry" },
  ] },
  { label: "Resources", items: [
    { label: "Blog", href: "/blog", d: "Engineering notes and guides" },
    { label: "Customers", href: "/customers", d: "How teams use AgentBrowser" },
    { label: "Enterprise", href: "/enterprise", d: "Custom limits, invoicing, security review" },
    { label: "Templates", href: "/templates", d: "Starter workflows you can run today" },
    { label: "Changelog", href: "/changelog", d: "What shipped recently" },
    { label: "Trust & Security", href: "/trust", d: "How we protect your data" },
  ] },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
] as const;

export const FOOTER = [
  { h: "Primitives", l: [["Browsers", "/browsers"], ["Agents", "/agents"], ["Search", "/search"], ["Fetch", "/fetch"], ["Runtime", "/runtime"], ["Identity", "/identity"], ["Models", "/models"], ["Observability", "/observability"]] },
  { h: "Industries", l: [["AI & Agents", "/industry/ai"], ["Healthcare", "/industry/healthcare"], ["Fintech", "/industry/fintech"], ["GTM", "/industry/gtm"], ["Legal", "/industry/legal"], ["Use cases", "/use-cases"]] },
  { h: "Developers", l: [["Docs", "/docs"], ["Templates", "/templates"], ["APIs & SDKs", "/docs#api"], ["Changelog", "/changelog"], ["Blog", "/blog"]] },
  { h: "Company", l: [["About", "/about"], ["Careers", "/careers"], ["Customers", "/customers"], ["Enterprise", "/enterprise"], ["Partner with Us", "/partners"], ["Trust & Security", "/trust"], ["Contact", "/contact"]] },
] as const;

const cta = (q: string) => q;

export const PAGES: PageDef[] = [
  { path: "browsers", eyebrow: "Primitive · Browsers", title: "A browser for every agent.", hl: "bg-lav", sub: "Launch isolated cloud browser sessions with one API call. Each session is created, metered and tracked for you, so your agent can focus on the task instead of the infrastructure.",
    blocks: [
      { type: "split", title: "Sessions on demand.", hl: "bg-cream", body: ["Create a session, hand its connection details to your agent framework and stop it when the work is done.", "Every session has a region, timeout and keep-alive policy, and shows up in your dashboard with its full lifecycle."], bullets: ["Isolated session per task", "Region and timeout controls", "Keep-alive for long workflows", "Full lifecycle history", "Concurrency limits per plan"], art: "computer" },
      { type: "features", title: "Built for unattended work", cols: 3, items: [
        { t: "Parallel by default", d: "Run many sessions at once, bounded by your plan's concurrency so costs never surprise you." },
        { t: "Predictable lifecycle", d: "Sessions expire on their timeout and can be stopped early from the dashboard or API." },
        { t: "Regional placement", d: "Pick the region closest to the site you are working with to keep latency low." },
        { t: "Usage you can audit", d: "Every launch is written to a credit ledger you can inspect, per key and per month." },
        { t: "Dashboard control", d: "Start, watch and stop sessions without writing code while you prototype." },
        { t: "Bring your own fleet", d: "Point AgentBrowser at your own CDP-compatible browser fleet through a single environment variable." } ] },
      { type: "code", title: "One call to launch", body: "Authenticate with an API key and create a session. The response includes its id, status and connection URL.", code: `curl -X POST https://YOUR_DOMAIN/api/v1/sessions \\\n  -H "Authorization: Bearer $AGENTBROWSER_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"region":"us-east","timeout":600,"startUrl":"https://example.com"}'` },
      { type: "faq", title: "Questions about browsers", items: [
        { q: "How many sessions can I run at once?", a: "Free allows 1, Starter 5, Growth 25 and Scale 100 concurrent sessions." },
        { q: "What happens when a session times out?", a: "It is marked completed automatically and stops counting against your concurrency." },
        { q: "Can I connect my own browsers?", a: "Yes. Set BROWSER_FLEET_URL on the server and new sessions will carry a connection URL for your fleet." } ] } ] },
  { path: "fetch", eyebrow: "Primitive · Fetch", title: "Every page, one endpoint.", hl: "bg-cream", sub: "Turn any public URL into clean text, links and metadata, or into structured JSON that matches the question you asked. Two endpoints cover most agent reading tasks.",
    blocks: [
      { type: "features", title: "What you can call", cols: 2, items: [
        { t: "Fetch", d: "Download a page safely and receive its title, description, readable text and outbound links as JSON." },
        { t: "Extract", d: "Describe the data you want in plain language and receive validated JSON generated from the page's real content." },
        { t: "Safe by design", d: "Requests to private networks, local addresses and non-standard ports are blocked to protect your infrastructure." },
        { t: "Metered clearly", d: "Fetch costs 1 credit and extract costs 5. Limits are enforced before work starts." } ] },
      { type: "code", title: "Extract structured data", body: "Ask for what you need. Missing values come back as null instead of guesses.", code: `curl -X POST https://YOUR_DOMAIN/api/v1/extract \\\n  -H "Authorization: Bearer $AGENTBROWSER_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"url":"https://example.com/pricing","prompt":"List each plan with name and monthly price"}'` },
      { type: "steps", title: "How a request flows", items: [
        { t: "Authenticate", d: "Your API key is hashed and matched; revoked keys are rejected immediately." },
        { t: "Check credits", d: "Your plan's monthly allowance is verified before any network call." },
        { t: "Retrieve", d: "The page is fetched with redirect and address validation at every hop." },
        { t: "Return", d: "You receive JSON, and the run is saved to your history." } ] } ] },
  { path: "runtime", eyebrow: "Primitive · Runtime", title: "Where agent logic runs.", hl: "bg-pinkl", sub: "Keep decision-making close to the browser. The runtime layer coordinates sessions, fetches and extractions into repeatable workflows with a history you can trust.",
    blocks: [
      { type: "split", title: "From steps to workflows.", hl: "bg-lav", body: ["Chain a fetch, an extraction and a session into a single repeatable flow driven by your own code or agent framework.", "Every call is recorded with its status and cost so failures are easy to explain."], bullets: ["Idempotent REST endpoints", "Structured JSON everywhere", "Per-call cost accounting", "Clear error codes (400, 401, 402, 422, 429)", "Works with any HTTP client"], art: "mountain" },
      { type: "features", title: "Designed for reliability", cols: 3, items: [
        { t: "Explicit limits", d: "Credits and concurrency are checked up front and return actionable errors." },
        { t: "Run history", d: "Extractions are saved with prompt, result and error so you can replay and debug." },
        { t: "Plain HTTP", d: "No proprietary client is required. Use curl, fetch, requests or your agent framework." } ] } ] },
  { path: "identity", eyebrow: "Primitive · Identity", title: "Sign in once. Stay signed in.", hl: "bg-sky", sub: "Most valuable data lives behind a login. Identity keeps your credentials scoped to your account and your keys revocable, so access stays under your control.",
    blocks: [
      { type: "features", title: "Account-level control", cols: 3, items: [
        { t: "Scoped API keys", d: "Create named keys per project or environment and revoke any of them in one click." },
        { t: "Hashed at rest", d: "Keys are shown once and stored only as SHA-256 hashes." },
        { t: "Row-level security", d: "Every table is protected by database policies so users can only reach their own records." },
        { t: "Last-used tracking", d: "See when each key was last used and retire the ones you no longer need." },
        { t: "Email verification", d: "Sign-up, sign-in and password recovery are handled by Supabase Auth." },
        { t: "Audit-friendly ledger", d: "Credit usage is stored per event, so you can reconcile spend at any time." } ] },
      { type: "faq", title: "Identity FAQ", items: [
        { q: "Can I see my full API key again?", a: "No. For your safety the full key is displayed only at creation. Create a new key if you lose it." },
        { q: "Does AgentBrowser store third-party site passwords?", a: "Not today. Credential vaulting for target sites is on our roadmap." } ] } ] },
  ...[
    ["ai", "AI & Agent Platforms", "Give your model hands.", "bg-lav", "LLMs can reason about the web but cannot reach most of it. AgentBrowser provides the browsing layer: sessions, reading and structured extraction behind a simple API.", ["Tool-calling agents that need live web data", "Research assistants that read many pages per question", "Evaluation harnesses that replay browsing tasks", "Retrieval pipelines that refresh from source sites"]],
    ["healthcare", "Healthcare", "Portals without the busywork.", "bg-pinkl", "Eligibility checks, claim status and document retrieval often live in portals without APIs. Automate the reading while you keep humans on the decisions.", ["Eligibility and benefits lookups", "Claim and authorization status checks", "Provider directory refreshes", "Collecting records from payer portals"]],
    ["fintech", "Fintech", "Reconcile what has no feed.", "bg-sky", "Pull balances, rates, statements and filings from dashboards that offer no export, into formats your models and ledgers can use.", ["Statement and balance collection", "Rate and index tracking", "Vendor portal reconciliation inputs", "Regulatory filing monitoring"]],
    ["gtm", "Go-to-market", "Know the market before they reply.", "bg-cream", "Enrich accounts, monitor competitors and research prospects at a pace no team could match manually.", ["Account and contact enrichment", "Competitor pricing and page monitoring", "Job-post and hiring signal tracking", "Lead research with structured outputs"]],
    ["legal", "Legal", "Check the record, not the rumor.", "bg-lav", "Search court, registry and filing sites and capture what they say, with every run logged for your audit trail.", ["Entity and registry lookups", "Docket and filing monitoring", "Document collection from public portals", "Evidence capture with run history"]],
  ].map(([slug, name, title, hl, sub, uses]) => ({ path: `industry/${slug}`, eyebrow: `Industries · ${name}`, title: title as string, hl: hl as string, sub: sub as string, blocks: [
    { type: "features", title: `${name} use cases`, cols: 2, items: (uses as string[]).map((u) => ({ t: u, d: "Automate it with sessions, fetch and extraction, with every run logged to your dashboard." })) },
    { type: "steps", title: "How teams get started", items: [{ t: "Create a key", d: "Sign up and generate an API key in under a minute." }, { t: "Prototype in the dashboard", d: "Try the Fetch and Extract tools on a real page." }, { t: "Wire up your agent", d: "Call the REST API from your code or agent framework." }, { t: "Scale up", d: "Upgrade when you need more credits and concurrency." }] },
    { type: "stats", title: "What you get", items: [{ v: "REST", l: "Simple integration", bg: "bg-pinkc" }, { v: "JSON", l: "Structured output", bg: "bg-mist" }, { v: "Logs", l: "Every run recorded", bg: "bg-cream" }, { v: "RLS", l: "Per-user data isolation", bg: "bg-sky" }] },
  ] as Block[] })),
  ...[
    ["browser-agents", "Browser Agents", "Power agents across logins, forms and portals.", "bg-lav", "Drive multi-step workflows on sites that only speak browser.", "Launch a session per task, read pages with Fetch, and hand structured results to your agent."],
    ["web-data-extraction", "Web Data Extraction", "Get data from sites with no API.", "bg-cream", "Turn any public page into JSON that matches your schema.", "Describe the fields you need and let Extract return validated JSON, with nulls for anything missing."],
    ["records-verification", "Records Verification", "Check KYB, background and title at the source.", "bg-pinkl", "Verify against official registries instead of stale aggregators.", "Fetch the registry page, extract the fields, and keep the run history as your evidence."],
    ["portal-filings", "Portal Filings", "File registrations, pay invoices and submit at scale.", "bg-sky", "Run repetitive portal submissions in parallel sessions.", "Use concurrency-limited sessions and the usage ledger to keep batches predictable."],
    ["document-retrieval", "Document Retrieval", "Collect receipts, statements and reports.", "bg-cream", "Gather documents from vendor portals on a schedule you control.", "Fetch listing pages, extract document links and pass them to your downloader."],
    ["data-migration", "Data Migration", "Import a customer's data from the system they're leaving.", "bg-lav", "Reduce onboarding friction for new customers.", "Extract records from the legacy UI into your schema and load them with your own code."],
    ["permissioned-data-access", "Permissioned Data Access", "Access accounts your users authorize.", "bg-pinkl", "Read user-authorized data with explicit consent and clear scopes.", "Scoped, revocable API keys and per-user data isolation keep access under control."],
    ["ai-assistants", "AI Assistants", "Build agents that act on behalf of your users.", "bg-sky", "Give assistants real browsing ability, not just chat.", "Expose Fetch, Extract and Sessions as tools in your assistant framework."],
  ].map(([slug, name, title, hl, sub, how]) => ({ path: `use-cases/${slug}`, eyebrow: `Use case · ${name}`, title, hl, sub, blocks: [
    { type: "steps", title: "How it works", items: [{ t: "Create a key", d: "Generate an API key in your dashboard." }, { t: "Fetch or launch", d: how }, { t: "Extract", d: "Describe the data you want and receive JSON." }, { t: "Audit", d: "Review runs and credits in your dashboard." }] },
    { type: "code", title: "Try it", body: "The same two calls power most workflows in this category.", code: `curl -X POST https://YOUR_DOMAIN/api/v1/extract \\\n  -H "Authorization: Bearer $AGENTBROWSER_API_KEY" -H "Content-Type: application/json" \\\n  -d '{"url":"https://example.com","prompt":"${name}: return the key fields as JSON"}'` },
  ] as Block[] })),
  { path: "use-cases", eyebrow: "Solutions · Use cases", title: "One platform, every workflow.", hl: "bg-cream", sub: "If a person can do it in a browser, an agent can be taught to. These are the workflows teams build first.",
    blocks: [{ type: "list", title: "All use cases", rows: [
      { t: "Browser Agents", d: "Power agents across logins, forms and portals.", tag: "SESSIONS" }, { t: "Web Data Extraction", d: "Get data from sites with no API.", tag: "EXTRACT" },
      { t: "Records Verification", d: "Check KYB, background and title at the source.", tag: "FETCH" }, { t: "Portal Filings", d: "File registrations, pay invoices and submit at scale.", tag: "SESSIONS" },
      { t: "Document Retrieval", d: "Collect receipts, statements and reports.", tag: "FETCH" }, { t: "Data Migration", d: "Import a customer's data from the system they're leaving.", tag: "EXTRACT" },
      { t: "Permissioned Data Access", d: "Access accounts your users authorize.", tag: "KEYS" }, { t: "AI Assistants", d: "Build agents that act on behalf of your users.", tag: "API" } ] }] },
  ...[
    ["agents", "Agents", "Browser agents from a prompt.", "bg-pinkl", "Managed agents that run a task from a plain-language prompt are on our roadmap. Today, bring your own agent framework and call our API."],
    ["search", "Search", "Find the right page from one query.", "bg-sky", "A web search endpoint built for agents is on our roadmap. Today, pair your own search provider with Fetch and Extract."],
    ["models", "Models", "One key, any model.", "bg-lav", "A unified model gateway is on our roadmap. Today, AI extraction uses a single configured Gemini model."],
  ].map(([slug, name, title, hl, sub]) => ({ path: slug, eyebrow: `Primitive · ${name} · Coming soon`, title, hl, sub, blocks: [
    { type: "features", title: "What to expect", cols: 3, items: [{ t: "Same API style", d: "Bearer keys, JSON in, JSON out, credit metering." }, { t: "Dashboard-first", d: "Try it in the dashboard before you automate it." }, { t: "Transparent status", d: "Follow progress in the changelog." }] },
    { type: "list", title: "Available today instead", rows: [{ t: "Fetch", d: "Read any public page as JSON.", tag: "LIVE" }, { t: "Extract", d: "Structured data with AI.", tag: "LIVE" }, { t: "Sessions", d: "Isolated session lifecycle and limits.", tag: "LIVE" }] },
  ] as Block[] })),
  { path: "observability", eyebrow: "Primitive · Observability", title: "See what your agents did.", hl: "bg-cream", sub: "Every session, fetch and extraction is recorded with status, source and cost, so debugging starts from facts.",
    blocks: [{ type: "features", title: "What you can inspect", cols: 3, items: [
      { t: "Session history", d: "Lifecycle, region, timeout and source for every session." }, { t: "Extraction runs", d: "Prompt, page title, result and error, saved per run." }, { t: "Credit ledger", d: "Per-event usage with daily and monthly rollups." },
      { t: "Key activity", d: "Last-used timestamps for every API key." }, { t: "Notifications", d: "Plan and account events in one inbox." }, { t: "Replays & logs", d: "Video replays and network logs are on the roadmap." } ] }] },
  { path: "enterprise", eyebrow: "Resources · Enterprise", title: "Operate at scale with full control.", hl: "bg-lav", sub: "Higher concurrency, custom limits, invoicing and a security review for teams running production fleets.",
    blocks: [{ type: "features", title: "What enterprise includes", cols: 3, items: [
      { t: "Custom concurrency", d: "Limits sized to your workload instead of plan defaults." }, { t: "Volume pricing", d: "Usage-based credits with committed discounts." }, { t: "Security review", d: "Walk through our controls and your requirements." },
      { t: "Invoicing", d: "Annual contracts and purchase orders." }, { t: "Dedicated support", d: "A named contact for launches and incidents." }, { t: "Your own fleet", d: "Connect sessions to a browser fleet you operate." } ] }] },
  { path: "templates", eyebrow: "Resources · Templates", title: "Start from a working flow.", hl: "bg-cream", sub: "Copy a recipe, replace the URL and run it. Each template uses the public API exactly as documented.",
    blocks: [{ type: "list", title: "Starter templates", rows: [
      { t: "Page summariser", d: "Fetch any article and return a clean title, text and links.", tag: "FETCH" },
      { t: "Pricing table extractor", d: "Pull plan names and prices from a pricing page into JSON.", tag: "EXTRACT" },
      { t: "Job-board watcher", d: "Extract open roles from a careers page on a schedule you control.", tag: "EXTRACT" },
      { t: "Link auditor", d: "Fetch a page and check every outbound link in your own code.", tag: "FETCH" },
      { t: "Parallel session fan-out", d: "Create several sessions and stop them when your workers finish.", tag: "SESSIONS" },
      { t: "Product spec collector", d: "Extract specifications from product pages into a consistent schema.", tag: "EXTRACT" } ] }] },
  { path: "changelog", eyebrow: "Resources · Changelog", title: "What we shipped.", hl: "bg-pinkl", sub: "Notable changes to the platform, newest first.",
    blocks: [{ type: "list", title: "Releases", rows: [
      { t: "Billing and plan limits", d: "Starter, Growth and Scale plans with verified payment confirmation and enforced credit and concurrency limits.", tag: "v1.2" },
      { t: "AI extraction", d: "Structured extraction from any public page, saved to your run history.", tag: "v1.1" },
      { t: "Public API", d: "Sessions, fetch and extract endpoints with revocable API keys.", tag: "v1.0" } ] }] },
  { path: "blog", eyebrow: "Resources · Blog", title: "Notes from the build.", hl: "bg-lav", sub: "Practical writing about agents, browsers and reliable automation.",
    blocks: [{ type: "list", title: "Latest posts", rows: [
      { t: "Why agents need a browser, not just an API", d: "Most of the web has no API. Here is how that shapes agent design.", tag: "Guide" },
      { t: "Designing safe fetchers", d: "Blocking private addresses, limiting redirects and capping payloads.", tag: "Security" },
      { t: "Credits, limits and honest metering", d: "How to charge for automation without surprising customers.", tag: "Product" },
      { t: "Structured extraction that does not hallucinate", d: "Null over guesswork: prompts and validation that keep outputs trustworthy.", tag: "AI" } ] }] },
  { path: "customers", eyebrow: "Resources · Customers", title: "How teams use it.", hl: "bg-sky", sub: "We are early, so we will not invent testimonials. These are the workflows teams are building today.",
    blocks: [{ type: "features", title: "Common workflows", cols: 3, items: [
      { t: "Research agents", d: "Read many sources per question and return cited, structured answers." },
      { t: "Price monitors", d: "Track competitor listings and alert on change." },
      { t: "Operations automation", d: "Pull reports from vendor portals into internal tools." },
      { t: "QA agents", d: "Click through your own product to catch broken flows." },
      { t: "Data enrichment", d: "Fill gaps in CRM records from public company pages." },
      { t: "Compliance monitoring", d: "Watch regulatory pages and flag updates." } ] }] },
  { path: "trust", eyebrow: "Company · Trust & Security", title: "Built to be trusted.", hl: "bg-cream", sub: "Security is a design constraint, not a feature checklist. Here is what is implemented today.",
    blocks: [{ type: "features", title: "Controls in place", cols: 2, items: [
      { t: "Row-level security", d: "Postgres policies isolate every customer's data at the database layer." },
      { t: "Hashed API keys", d: "Only SHA-256 hashes are stored. Keys are revocable at any time." },
      { t: "SSRF protection", d: "Private, loopback and link-local destinations are blocked for every fetch and redirect." },
      { t: "Verified payments", d: "Plan upgrades are applied only after a signature-verified Stripe webhook." },
      { t: "Server-side secrets", d: "Service credentials never reach the browser." },
      { t: "Limits everywhere", d: "Payload size, timeouts, credits and concurrency are all capped." } ] }] },
  { path: "careers", eyebrow: "Company · Careers", title: "Help build the agent web.", hl: "bg-pinkl", sub: "We are a small team and hire slowly. Tell us how you would make agents better at the web.",
    blocks: [{ type: "list", title: "Open roles", rows: [{ t: "Founding infrastructure engineer", d: "Own browser fleet reliability, scheduling and cost.", tag: "Remote" }, { t: "Developer advocate", d: "Write, demo and teach. Make developers successful.", tag: "Remote" }, { t: "Product designer", d: "Shape dashboards and docs that feel effortless.", tag: "Remote" }] }] },
  { path: "partners", eyebrow: "Company · Partners", title: "Build with us.", hl: "bg-lav", sub: "Agent frameworks, automation platforms and consultancies can integrate AgentBrowser and grow with us.",
    blocks: [{ type: "features", title: "Partnership paths", cols: 3, items: [{ t: "Integrations", d: "Ship an AgentBrowser connector in your framework or platform." }, { t: "Agencies", d: "Deliver automation projects for clients on our infrastructure." }, { t: "Resellers", d: "Bundle capacity into your own product with volume terms." }] }] },
  { path: "about", eyebrow: "Company · About", title: "The web, as programmable as an API.", hl: "bg-cream", sub: "Most of what people do online cannot be reached by an API. We are building the infrastructure that lets software work there safely.",
    blocks: [{ type: "split", title: "Why we exist.", hl: "bg-pinkl", body: ["Agents are only as capable as the tools they can reach. The browser is the web's native interface, so it is the most general tool there is.", "We focus on the unglamorous parts: isolation, limits, accounting and honest error messages."], bullets: ["Reliability before novelty", "Transparent metering", "Security by default", "Plain, documented APIs"], art: "computer" }] },
  { path: "privacy", eyebrow: "Legal", title: "Privacy policy.", hl: "bg-mist", sub: "Draft policy for review by counsel before launch.",
    blocks: [{ type: "list", title: "Summary", rows: [{ t: "What we collect", d: "Account email, name, company, API usage records and content you submit to the platform." }, { t: "How we use it", d: "To operate the service, enforce limits, process billing and provide support." }, { t: "Processors", d: "Supabase (database and authentication) and Stripe (payments)." }, { t: "Your rights", d: "Contact us to access, correct or delete your data." }] }] },
  { path: "terms", eyebrow: "Legal", title: "Terms of service.", hl: "bg-mist", sub: "Draft terms for review by counsel before launch.",
    blocks: [{ type: "list", title: "Summary", rows: [{ t: "Acceptable use", d: "Only access sites you are permitted to access and respect their terms and robots directives." }, { t: "Fair limits", d: "Credits and concurrency are set by your plan." }, { t: "Billing", d: "Paid plans are billed through Stripe Payment Links." }, { t: "Termination", d: "We may suspend accounts that abuse the platform." }] }] },
];
export const pageByPath = (p: string) => PAGES.find((x) => x.path === p);
void cta;
