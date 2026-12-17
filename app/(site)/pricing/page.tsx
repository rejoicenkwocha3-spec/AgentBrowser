import Link from "next/link";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import { PLANS, CREDIT_COST } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";
import { checkoutUrl } from "@/lib/checkout";
import { Blocks, CtaBand } from "@/components/site/Blocks";

export const metadata: Metadata = { title: "Pricing", description: "Simple monthly plans with transparent credits and concurrency limits." };
export const dynamic = "force-dynamic";

export default async function Pricing() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return (<>
    <section className="dots"><div className="frame pad !border-transparent py-20 lg:py-28">
      <div className="mono-label mb-6 text-[#41507a]">Pricing</div>
      <h1 className="text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[1.05] tracking-tight"><span className="hl bg-cream">Pay for the web you use.</span></h1>
      <p className="mt-8 max-w-2xl text-xl">Start free. Upgrade when your agents need more credits and concurrency. Limits are enforced by the platform, so there are no surprise bills.</p>
    </div></section>
    <section className="hline"><div className="frame pad py-16">
      <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => (
          <div key={p.id} className={`relative flex flex-col bg-white p-8 ${"popular" in p ? "ring-2 ring-inset ring-brand" : ""}`}>
            {"popular" in p && <span className="mono-label absolute right-4 top-4 bg-brand px-2 py-1 text-white">Popular</span>}
            <div className="mono-label text-mute">{p.name}</div>
            <div className="mt-4 text-6xl font-semibold tracking-tight">${p.price}<span className="text-lg font-normal text-mute">/mo</span></div>
            <p className="mt-4 min-h-12 text-mute">{p.blurb}</p>
            <ul className="mt-6 flex-1 space-y-3 text-[15px]">
              {[`${p.credits.toLocaleString()} credits / month`, `${p.sessions} concurrent session${p.sessions > 1 ? "s" : ""}`, `${p.retention} run history`, "REST API + dashboard", p.id === "free" ? "Community support" : "Email support"].map((f) => <li key={f} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}
            </ul>
            <Link href={p.id === "free" ? "/signup" : checkoutUrl(p.link, user)} className={`btn mt-8 justify-center ${"popular" in p ? "btn-brand" : "btn-dark"}`}>{p.id === "free" ? "Start free" : `Choose ${p.name}`}</Link>
          </div>))}
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-line bg-cream p-8 md:flex-row md:items-center">
        <div><h3 className="text-2xl font-semibold">Enterprise</h3><p className="mt-1 text-mute">Higher concurrency, custom limits, invoicing and a security review.</p></div>
        <Link href="/contact" className="btn btn-dark">Talk to sales</Link>
      </div>
    </div></section>
    <section className="hline"><div className="frame pad py-16 lg:py-24">
      <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold tracking-tight">Compare plans</h2>
      <div className="mt-10 overflow-x-auto"><table className="w-full min-w-[720px] border border-line text-left text-[15px]">
        <thead className="bg-mist"><tr><th className="p-4 font-semibold">Feature</th>{PLANS.map((p) => <th key={p.id} className="p-4 font-semibold">{p.name}</th>)}</tr></thead>
        <tbody>{[
          ["Price", ...PLANS.map((p) => p.price ? `$${p.price}/mo` : "$0")],
          ["Credits / month", ...PLANS.map((p) => p.credits.toLocaleString())],
          ["Concurrent sessions", ...PLANS.map((p) => String(p.sessions))],
          ["Fetch API (1 credit)", "Yes", "Yes", "Yes", "Yes"],
          ["AI Extract API (5 credits)", "Yes", "Yes", "Yes", "Yes"],
          ["Browser regions", "4", "4", "4", "4"],
          ["Run history", ...PLANS.map((p) => p.retention)],
          ["Scoped API keys", "Up to 10", "Up to 10", "Up to 10", "Up to 10"],
          ["Support", "Community", "Email", "Email", "Email"],
        ].map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={`p-4 ${i === 0 ? "font-medium" : "text-mute"}`}>{c}</td>)}</tr>)}</tbody>
      </table></div>
      <p className="mt-6 text-mute">Not sure which plan fits? A typical fetch costs 1 credit, so the Starter plan covers roughly 5,000 page reads a month. <Link className="underline" href="/contact">Contact our team</Link>.</p>
    </div></section>
    <Blocks blocks={[
      { type: "stats", title: "How credits work", items: [{ v: `${CREDIT_COST.session}`, l: "Credits · Browser session", bg: "bg-pinkc" }, { v: `${CREDIT_COST.fetch}`, l: "Credit · Fetch", bg: "bg-mist" }, { v: `${CREDIT_COST.extract}`, l: "Credits · AI extraction", bg: "bg-cream" }, { v: "Monthly", l: "Resets on the 1st (UTC)", bg: "bg-sky" }] },
      { type: "faq", title: "Pricing questions", items: [
        { q: "How do upgrades work?", a: "Choose a plan, pay through Stripe, and your account is upgraded as soon as Stripe confirms the payment to our server. Use the same email you registered with." },
        { q: "What happens if I run out of credits?", a: "Requests return a 402 error until the next monthly reset or until you upgrade. Nothing is billed automatically beyond your plan." },
        { q: "Can I cancel?", a: "Yes. Contact support to cancel; your plan remains active for the period you paid for." },
        { q: "What does AgentBrowser do?", a: "AgentBrowser lets your software use the web like a person: launch cloud browser sessions, read pages as JSON and extract structured data with AI, all through one REST API with usage you can audit." },
        { q: "Do plans scale past their included usage?", a: "No. We enforce your plan's limits so there are no surprise bills. Upgrade or contact sales for more headroom." },
        { q: "Is there a test mode?", a: "The checkout links currently run in Stripe test mode. Use Stripe's test card 4242 4242 4242 4242." } ] },
    ]} />
    <CtaBand title="Start building on the whole web." />
  </>);
}
