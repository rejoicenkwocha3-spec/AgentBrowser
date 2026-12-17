import { getCtx, creditsUsed } from "@/lib/dash";
import { Bar, Card, DayChart, PageHead, Stat, fmt } from "@/components/dash/ui";

export default async function Usage() {
  const c = await getCtx();
  const { rows, used } = await creditsUsed(c.db, c.userId);
  const by = (k: string) => rows.filter((r) => r.kind === k);
  const { data: recent } = await c.db.from("usage_events").select("*").order("created_at", { ascending: false }).limit(20);
  const left = Math.max(0, c.plan.credits - used);
  return (<>
    <PageHead title="Usage" sub="Credits reset on the 1st of each month (UTC)." />
    <Card className="mb-6"><div className="flex items-end justify-between"><div><div className="text-4xl font-semibold">{used.toLocaleString()} <span className="text-lg font-normal text-mute">/ {c.plan.credits.toLocaleString()} credits</span></div><div className="mt-1 text-mute">{left.toLocaleString()} remaining on the {c.plan.name} plan</div></div></div><div className="mt-4"><Bar used={used} limit={c.plan.credits} /></div></Card>
    <div className="grid gap-3 sm:grid-cols-3">
      <Stat label="Sessions" value={by("session").length} sub={`${by("session").reduce((a, r) => a + r.credits, 0)} credits`} bg="bg-sky" />
      <Stat label="Fetches" value={by("fetch").length} sub={`${by("fetch").reduce((a, r) => a + r.credits, 0)} credits`} bg="bg-mist" />
      <Stat label="Extractions" value={by("extract").length} sub={`${by("extract").reduce((a, r) => a + r.credits, 0)} credits`} bg="bg-cream" />
    </div>
    <Card title="Daily credits · 30 days" className="mt-6"><DayChart rows={rows} days={30} /></Card>
    <Card title="Recent events" className="mt-6 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead className="text-mute"><tr><th className="pb-2">When</th><th>Type</th><th>Credits</th><th>Source</th></tr></thead><tbody>{(recent ?? []).map((e) => <tr key={e.id} className="border-t border-line"><td className="py-2">{fmt(e.created_at)}</td><td>{e.kind}</td><td>{e.credits}</td><td>{(e.meta as { source?: string } | null)?.source ?? "—"}</td></tr>)}</tbody></table></Card>
  </>);
}
