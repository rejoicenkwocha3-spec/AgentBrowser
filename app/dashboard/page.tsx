import Link from "next/link";
import { getCtx, creditsUsed } from "@/lib/dash";
import { expireSessions } from "@/lib/services";
import { Badge, Bar, Card, DayChart, PageHead, Stat, fmt } from "@/components/dash/ui";

export default async function Overview() {
  const c = await getCtx(); await expireSessions(c.db, c.userId);
  const [{ used, rows }, { data: sessions }, { data: prof }] = await Promise.all([
    creditsUsed(c.db, c.userId),
    c.db.from("browser_sessions").select("*").order("created_at", { ascending: false }).limit(6),
    c.db.from("profiles").select("full_name").eq("id", c.userId).maybeSingle(),
  ]);
  const running = (sessions ?? []).filter((s) => s.status === "running").length;
  const calls = rows.length;
  return (<>
    <PageHead title={`Welcome${prof?.full_name ? `, ${prof.full_name.split(" ")[0]}` : ""}`} sub="Here’s what your agents did this month.">
      <Link href="/dashboard/sessions" className="btn btn-brand">New session</Link>
    </PageHead>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Credits used" value={used.toLocaleString()} sub={`of ${c.plan.credits.toLocaleString()}`} bg="bg-pinkc" />
      <Stat label="Running sessions" value={running} sub={`limit ${c.plan.sessions}`} bg="bg-sky" />
      <Stat label="API calls (month)" value={calls} bg="bg-cream" />
      <Stat label="Plan" value={c.plan.name} sub={`$${c.plan.price}/mo`} bg="bg-mist" />
    </div>
    <div className="mt-6 grid gap-6 xl:grid-cols-3">
      <Card title="Credits · last 14 days" className="xl:col-span-2"><DayChart rows={rows} /><div className="mt-6"><Bar used={used} limit={c.plan.credits} /></div></Card>
      <Card title="Get started"><ol className="space-y-3 text-[15px]">
        <li><Link className="underline" href="/dashboard/api-keys">1. Create an API key</Link></li><li><Link className="underline" href="/dashboard/tools">2. Try Fetch & Extract</Link></li><li><Link className="underline" href="/dashboard/sessions">3. Launch a session</Link></li><li><Link className="underline" href="/docs">4. Read the docs</Link></li></ol></Card>
    </div>
    <Card title="Recent sessions" className="mt-6">
      {(sessions ?? []).length === 0 ? <p className="text-mute">No sessions yet.</p> : <table className="w-full text-left text-sm"><thead className="text-mute"><tr><th className="pb-2">Session</th><th>Status</th><th>Region</th><th>Started</th></tr></thead><tbody>{sessions!.map((s) => <tr key={s.id} className="border-t border-line"><td className="py-2.5 font-mono">{s.id.slice(0, 8)}</td><td><Badge s={s.status} /></td><td>{s.region}</td><td>{fmt(s.started_at)}</td></tr>)}</tbody></table>}
    </Card>
  </>);
}
