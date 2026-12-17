import Image from "next/image";
import Link from "next/link";
import type { Block } from "@/lib/content";
import { ArrowRight } from "lucide-react";

const H2 = ({ children, hl }: { children: React.ReactNode; hl?: string }) => (
  <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.1] tracking-tight"><span className={`hl ${hl ?? ""}`}>{children}</span></h2>
);
export function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => <section key={i} className="hline"><div className="frame pad py-16 lg:py-24"><One b={b} /></div></section>)}</>;
}
function One({ b }: { b: Block }) {
  switch (b.type) {
    case "features": return (<><H2>{b.title}</H2>
      <div className={`mt-12 grid gap-px bg-line border border-line ${b.cols === 2 ? "md:grid-cols-2" : b.cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3"}`}>
        {b.items.map((x, n) => <div key={n} className="bg-white p-8"><div className="mono-label mb-4 text-brand">{String(n + 1).padStart(2, "0")}</div><h3 className="text-xl font-semibold">{x.t}</h3><p className="mt-3 leading-relaxed text-mute">{x.d}</p></div>)}</div></>);
    case "split": return (
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div><H2 hl={b.hl}>{b.title}</H2>{b.body.map((p) => <p key={p} className="mt-6 max-w-md text-lg text-mute">{p}</p>)}
          {b.bullets && <ul className="mt-8 space-y-2.5 font-mono text-[15px]">{b.bullets.map((x) => <li key={x} className="flex items-center gap-3"><i className="h-4 w-4 bg-sky" />{x}</li>)}</ul>}</div>
        <div className="flex justify-center">{b.art === "mountain" ? <Image src="/art/hero-mountains.png" alt="" width={900} height={260} className="pixelated w-full" /> : <Image src="/art/retro-computer.png" alt="" width={720} height={600} className="pixelated w-full max-w-[560px]" />}</div>
      </div>);
    case "steps": return (<><H2>{b.title}</H2><div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">{b.items.map((x, n) => <div key={n} className="border-t-2 border-lav pt-5"><div className="font-mono text-sm text-brand">STEP {n + 1}</div><h3 className="mt-2 text-xl font-semibold">{x.t}</h3><p className="mt-2 text-mute">{x.d}</p></div>)}</div></>);
    case "code": return (<div className="grid gap-10 lg:grid-cols-[4fr_6fr]"><div><H2>{b.title}</H2><p className="mt-6 text-lg text-mute">{b.body}</p></div><pre className="overflow-x-auto bg-ink p-6 font-mono text-[13px] leading-6 text-[#e8f0ff]">{b.code}</pre></div>);
    case "list": return (<><H2>{b.title}</H2><div className="mt-10 border-t border-line">{b.rows.map((r) => <div key={r.t} className="grid gap-2 border-b border-line py-6 md:grid-cols-[3fr_6fr_1fr] md:items-center"><h3 className="text-xl font-semibold">{r.t}</h3><p className="text-mute">{r.d}</p>{r.tag && <span className="mono-label w-fit bg-cream px-2 py-1 md:justify-self-end">{r.tag}</span>}</div>)}</div></>);
    case "stats": return (<><H2>{b.title}</H2><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{b.items.map((s) => <div key={s.l} className={`${s.bg} p-6 pb-5`}><div className="text-4xl font-semibold tracking-tight">{s.v}</div><div className="mono-label mt-5">{s.l}</div></div>)}</div></>);
    case "faq": return (<><H2>{b.title}</H2><div className="mt-10 max-w-3xl">{b.items.map((f) => <details key={f.q} className="group border-b border-line py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">{f.q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 text-mute">{f.a}</p></details>)}</div></>);
  }
}
export function CtaBand({ title = "100% of the web at production scale." }: { title?: string }) {
  return (
    <section className="hline"><div className="frame pad py-24 text-center">
      <h2 className="mx-auto max-w-3xl text-[clamp(1.8rem,3.2vw,2.8rem)] font-semibold tracking-tight">{title}</h2>
      <p className="mt-6 text-lg text-mute">No obstacles for your agents.<br />No limits on what they can accomplish.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn btn-dark">Try for free <ArrowRight size={16} /></Link><Link href="/contact" className="btn btn-blue">Talk to sales <ArrowRight size={16} /></Link></div>
    </div></section>
  );
}
