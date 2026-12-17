import { getCtx } from "@/lib/dash";
import { ExtractForm, FetchForm } from "@/components/dash/Forms";
import { Badge, Card, PageHead, fmt } from "@/components/dash/ui";

export default async function Tools() {
  const c = await getCtx();
  const { data: runs } = await c.db.from("extractions").select("*").order("created_at", { ascending: false }).limit(15);
  const aiOn = !!process.env.GEMINI_API_KEY;
  return (<>
    <PageHead title="Fetch & Extract" sub="Try the same endpoints your agents call through the API." />
    <div className="grid gap-6 xl:grid-cols-2">
      <Card title="Fetch a page"><FetchForm /></Card>
      <Card title="AI extraction">{aiOn ? <ExtractForm /> : <p className="bg-cream p-4 text-sm">AI extraction is not enabled on this server. Add <code className="font-mono">GEMINI_API_KEY</code> to the environment to turn it on.</p>}</Card>
    </div>
    <Card title="Extraction history" className="mt-6">
      {(runs ?? []).length === 0 ? <p className="text-mute">No extractions yet.</p> : <div className="divide-y divide-line">{runs!.map((r) => (
        <details key={r.id} className="py-3"><summary className="flex cursor-pointer flex-wrap items-center gap-3"><Badge s={r.status} /><span className="font-medium">{r.prompt.slice(0, 80)}</span><span className="truncate text-sm text-mute">{r.url}</span><span className="ml-auto text-xs text-mute">{fmt(r.created_at)}</span></summary>
          <pre className="mt-3 max-h-80 overflow-auto bg-ink p-4 font-mono text-xs text-[#e8f0ff]">{r.error ?? JSON.stringify(r.result, null, 2)}</pre></details>))}</div>}
    </Card>
  </>);
}
