import { getCtx } from "@/lib/dash";
import { expireSessions } from "@/lib/services";
import { stopSessionAction } from "../actions";
import { LaunchForm } from "@/components/dash/Forms";
import { Badge, Card, PageHead, fmt } from "@/components/dash/ui";

export default async function Sessions() {
  const c = await getCtx(); await expireSessions(c.db, c.userId);
  const [{ data: sessions }, { data: projects }] = await Promise.all([
    c.db.from("browser_sessions").select("*").order("created_at", { ascending: false }).limit(50),
    c.db.from("projects").select("id,name").order("created_at"),
  ]);
  const running = (sessions ?? []).filter((s) => s.status === "running").length;
  return (<>
    <PageHead title="Sessions" sub={`${running} of ${c.plan.sessions} concurrent sessions in use on the ${c.plan.name} plan. Each launch costs 10 credits.`} />
    <Card title="Launch a session"><LaunchForm projects={projects ?? []} /></Card>
    <Card title="History" className="mt-6 overflow-x-auto">
      {(sessions ?? []).length === 0 ? <p className="text-mute">Nothing here yet. Launch your first session above.</p> :
      <table className="w-full min-w-[640px] text-left text-sm"><thead className="text-mute"><tr><th className="pb-2">ID</th><th>Status</th><th>Region</th><th>Timeout</th><th>Source</th><th>Started</th><th>Connect URL</th><th /></tr></thead><tbody>
        {sessions!.map((s) => <tr key={s.id} className="border-t border-line"><td className="py-2.5 font-mono">{s.id.slice(0, 8)}</td><td><Badge s={s.status} /></td><td>{s.region}</td><td>{s.timeout_s}s</td><td>{s.source}</td><td>{fmt(s.started_at)}</td><td className="max-w-[200px] truncate font-mono text-xs">{s.connect_url ?? <span className="text-mute">no fleet configured</span>}</td>
          <td>{s.status === "running" && <form action={stopSessionAction}><input type="hidden" name="id" value={s.id} /><button className="text-brand underline">Stop</button></form>}</td></tr>)}
      </tbody></table>}
    </Card>
  </>);
}
