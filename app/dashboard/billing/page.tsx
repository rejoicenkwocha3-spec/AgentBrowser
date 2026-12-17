import Link from "next/link";
import { Check } from "lucide-react";
import { getCtx } from "@/lib/dash";
import { PLANS } from "@/lib/plans";
import { checkoutUrl } from "@/lib/checkout";
import { Card, PageHead, fmt } from "@/components/dash/ui";

export default async function Billing({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  const c = await getCtx(); const sp = await searchParams;
  return (<>
    <PageHead title="Billing" sub="Manage your plan. Upgrades are applied once Stripe confirms your payment." />
    {sp.paid && <p className="mb-6 bg-cream p-4 text-sm">Thanks! Your plan updates as soon as the payment confirmation arrives (usually within seconds). Refresh this page if it hasn’t changed.</p>}
    <Card title="Current plan"><div className="flex flex-wrap items-end justify-between gap-4"><div><div className="text-4xl font-semibold">{c.plan.name}</div><div className="mt-1 text-mute">{c.plan.credits.toLocaleString()} credits/month · {c.plan.sessions} concurrent sessions</div></div>
      <div className="text-sm text-mute">{c.sub?.stripe_session_id ? `Last payment confirmed ${fmt(c.sub.updated_at)}` : "No paid subscription"}</div></div></Card>
    <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
      {PLANS.filter((p) => p.id !== "free").map((p) => { const cur = p.id === c.plan.id; return (
        <div key={p.id} className="bg-white p-6"><div className="mono-label text-mute">{p.name}</div><div className="mt-3 text-4xl font-semibold">${p.price}<span className="text-base font-normal text-mute">/mo</span></div>
          <ul className="mt-4 space-y-2 text-sm">{[`${p.credits.toLocaleString()} credits`, `${p.sessions} concurrent sessions`, `${p.retention} history`].map((f) => <li key={f} className="flex gap-2"><Check size={16} className="text-brand" />{f}</li>)}</ul>
          {cur ? <div className="btn btn-soft mt-6 w-full justify-center">Current plan</div> : <a href={checkoutUrl(p.link, c.user)} className="btn btn-dark mt-6 w-full justify-center">{p.price > c.plan.price ? "Upgrade" : "Switch"} to {p.name}</a>}</div>); })}
    </div>
    <p className="mt-6 text-sm text-mute">Checkout runs in Stripe test mode (card 4242 4242 4242 4242). Use your account email at checkout. Need more? <Link className="underline" href="/contact">Talk to sales</Link>.</p>
  </>);
}
