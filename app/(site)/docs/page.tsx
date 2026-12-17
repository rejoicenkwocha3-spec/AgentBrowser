import type { Metadata } from "next";
import Link from "next/link";
import { CREDIT_COST } from "@/lib/plans";
export const metadata: Metadata = { title: "Docs", description: "AgentBrowser API reference and quickstart." };

const Code = ({ c }: { c: string }) => <pre className="my-4 overflow-x-auto bg-ink p-5 font-mono text-[13px] leading-6 text-[#e8f0ff]">{c}</pre>;
const H = ({ id, children }: { id: string; children: React.ReactNode }) => <h2 id={id} className="mt-16 scroll-mt-28 text-3xl font-semibold tracking-tight first:mt-0">{children}</h2>;
const SECTIONS = [["quickstart", "Quickstart"], ["auth", "Authentication"], ["api", "Sessions"], ["fetch", "Fetch"], ["extract", "Extract"], ["errors", "Errors"], ["limits", "Credits & limits"]];

export default function Docs() {
  return (<>
    <section className="dots"><div className="frame pad !border-transparent py-16"><div className="mono-label mb-4 text-[#41507a]">Developers</div><h1 className="text-[clamp(2.2rem,4.6vw,3.8rem)] font-semibold tracking-tight"><span className="hl bg-cream">Documentation</span></h1></div></section>
    <div className="frame pad grid gap-12 py-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)]">
      <nav className="lg:sticky lg:top-28 lg:self-start"><ul className="space-y-2 font-mono text-sm">{SECTIONS.map(([id, t]) => <li key={id}><a href={`#${id}`} className="hover:text-brand">{t}</a></li>)}</ul></nav>
      <article className="max-w-3xl text-[17px] leading-relaxed">
        <H id="quickstart">Quickstart</H>
        <ol className="mt-4 list-decimal space-y-2 pl-6"><li><Link className="underline" href="/signup">Create an account</Link>.</li><li>Open <Link className="underline" href="/dashboard/api-keys">API keys</Link> and create a key. It is shown once.</li><li>Export it: <code className="bg-mist px-1.5 font-mono text-sm">export AGENTBROWSER_API_KEY=ab_live_…</code></li></ol>
        <H id="auth">Authentication</H>
        <p className="mt-3">Send your key as a bearer token. <code className="bg-mist px-1.5 font-mono text-sm">x-api-key</code> is also accepted.</p>
        <Code c={`Authorization: Bearer ab_live_xxxxxxxx`} />
        <H id="api">Sessions</H>
        <p className="mt-3"><b>POST /api/v1/sessions</b> creates a session. Body (all optional): <code className="bg-mist px-1.5 font-mono text-sm">region</code> (us-east | us-west | eu-west | ap-southeast), <code className="bg-mist px-1.5 font-mono text-sm">timeout</code> seconds (30–21600), <code className="bg-mist px-1.5 font-mono text-sm">keepAlive</code>, <code className="bg-mist px-1.5 font-mono text-sm">startUrl</code>.</p>
        <Code c={`curl -X POST $BASE/api/v1/sessions -H "Authorization: Bearer $KEY" \\\n  -H "Content-Type: application/json" -d '{"region":"eu-west","timeout":600}'`} />
        <p><b>GET /api/v1/sessions</b> lists recent sessions. <b>POST /api/v1/sessions/:id/stop</b> stops one.</p>
        <p className="mt-3 border-l-4 border-brand bg-cream p-4 text-base">Note: <code className="font-mono">connect_url</code> is populated only when the server is configured with a browser fleet (<code className="font-mono">BROWSER_FLEET_URL</code>). Without one, sessions are control-plane records.</p>
        <H id="fetch">Fetch</H>
        <p className="mt-3"><b>POST /api/v1/fetch</b> with <code className="bg-mist px-1.5 font-mono text-sm">{`{"url":"https://…"}`}</code> returns <code className="font-mono text-sm">status, title, description, text, links, bytes</code>.</p>
        <H id="extract">Extract</H>
        <p className="mt-3"><b>POST /api/v1/extract</b> with <code className="bg-mist px-1.5 font-mono text-sm">{`{"url":"…","prompt":"…"}`}</code> returns a saved run whose <code className="font-mono text-sm">result</code> is JSON. Requires the server to have an AI key configured.</p>
        <H id="errors">Errors</H>
        <table className="mt-4 w-full border border-line text-left text-base"><tbody>{[["400", "Invalid request body"], ["401", "Missing or invalid API key"], ["402", "Monthly credits exhausted"], ["422", "Target page could not be fetched or processed"], ["429", "Concurrent session limit reached"], ["503", "Feature not configured on the server"]].map(([c, d]) => <tr key={c} className="border-b border-line"><td className="w-20 p-3 font-mono">{c}</td><td className="p-3">{d}</td></tr>)}</tbody></table>
        <H id="limits">Credits &amp; limits</H>
        <p className="mt-3">Session = {CREDIT_COST.session} credits, fetch = {CREDIT_COST.fetch}, extract = {CREDIT_COST.extract}. Allowances reset monthly (UTC). See <Link className="underline" href="/pricing">pricing</Link>.</p>
      </article>
    </div></>);
}
