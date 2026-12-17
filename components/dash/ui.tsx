export const PageHead = ({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-tight">{title}</h1>{sub && <p className="mt-1 text-mute">{sub}</p>}</div>{children}</div>);
export const Card = ({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) => (
  <section className={`border border-line bg-white p-6 ${className}`}>{title && <h2 className="mono-label mb-4 text-mute">{title}</h2>}{children}</section>);
export const Stat = ({ label, value, sub, bg }: { label: string; value: React.ReactNode; sub?: string; bg: string }) => (
  <div className={`${bg} p-5`}><div className="mono-label text-[#333]">{label}</div><div className="mt-6 text-4xl font-semibold tracking-tight">{value}</div>{sub && <div className="mt-1 text-sm text-[#444]">{sub}</div>}</div>);
export const Bar = ({ used, limit }: { used: number; limit: number }) => {
  const p = Math.min(100, (used / Math.max(1, limit)) * 100);
  return <div className="h-2.5 w-full bg-mist"><div className={`h-full ${p > 90 ? "bg-brand" : "bg-[#5871b4]"}`} style={{ width: `${p}%` }} /></div>;
};
export function Badge({ s }: { s: string }) {
  const c = s === "running" ? "bg-[#b9f5c4]" : s === "failed" ? "bg-pinkc" : "bg-mist";
  return <span className={`${c} px-2 py-0.5 font-mono text-xs uppercase`}>{s}</span>;
}
export function DayChart({ rows, days = 14 }: { rows: { created_at: string; credits: number }[]; days?: number }) {
  const buckets = Array.from({ length: days }, (_, i) => { const d = new Date(); d.setUTCDate(d.getUTCDate() - (days - 1 - i)); return { key: d.toISOString().slice(0, 10), v: 0 }; });
  rows.forEach((r) => { const b = buckets.find((x) => x.key === r.created_at.slice(0, 10)); if (b) b.v += r.credits; });
  const max = Math.max(1, ...buckets.map((b) => b.v));
  return (<div><div className="flex h-36 items-end gap-1.5" role="img" aria-label="Credits used per day">{buckets.map((b) => <div key={b.key} className="group relative flex-1"><div className="bg-[#5871b4] transition group-hover:bg-brand" style={{ height: `${Math.max(2, (b.v / max) * 100)}%` }} /><span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap bg-ink px-1.5 py-0.5 text-[10px] text-white group-hover:block">{b.key.slice(5)}: {b.v}</span></div>)}</div>
    <div className="mt-2 flex justify-between font-mono text-[10px] text-mute"><span>{buckets[0].key.slice(5)}</span><span>{buckets[days - 1].key.slice(5)}</span></div></div>);
}
export const fmt = (s?: string | null) => s ? new Date(s).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
