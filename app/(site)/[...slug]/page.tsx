import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PAGES, pageByPath } from "@/lib/content";
import { Blocks, CtaBand } from "@/components/site/Blocks";
import { GridStrip } from "@/components/site/GridStrip";
import { ArrowRight } from "lucide-react";

type P = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.path.split("/") }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = pageByPath((await params).slug.join("/")); return p ? { title: p.eyebrow.split("· ").pop(), description: p.sub } : {};
}
export default async function Page({ params }: P) {
  const p = pageByPath((await params).slug.join("/")); if (!p) notFound();
  const legal = p.eyebrow === "Legal";
  return (<>
    <section className="dots"><div className="frame pad py-20 lg:py-28 !border-transparent">
      <div className="mono-label mb-6 text-[#41507a]">{p.eyebrow}</div>
      <h1 className="max-w-4xl text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[1.05] tracking-tight"><span className={`hl ${p.hl}`}>{p.title}</span></h1>
      <p className="mt-8 max-w-2xl text-xl leading-snug">{p.sub}</p>
      {!legal && <div className="mt-10 flex flex-wrap gap-3"><Link href="/signup" className="btn btn-dark">Get started <ArrowRight size={16} /></Link><Link href="/docs" className="btn bg-white/80">Read the docs</Link></div>}
    </div></section>
    <div className="frame !border-b-0"><GridStrip blocks={[{ col: 2, color: "#0000d6", h: 34 }, { col: 9, span: 2.5, color: "#00aaff", h: 36 }]} h={110} /></div>
    <Blocks blocks={p.blocks} />
    {!legal && <CtaBand title="Put your agents on the whole web." />}
  </>);
}
