import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { AGENT_SETUP_PROMPT } from "@/lib/brand";
import { CopyButton } from "@/components/site/CopyButton";
import { GridStrip } from "@/components/site/GridStrip";
import { HomeTabs } from "@/components/site/HomeTabs";
import { ILLUS } from "@/components/site/Illustrations";
import { CtaBand } from "@/components/site/Blocks";
import { PLANS } from "@/lib/plans";

const CARDS = [
  { i: "sleep", t: "Build agents that never sleep", d: "Send your agent to search, organize, and act on data while you do literally anything else.", h: "/use-cases/browser-agents" },
  { i: "login", t: "Access the 85% APIs can’t reach", d: "Your agent reads and navigates pages across the web, including the ones with no API at all.", h: "/use-cases/permissioned-data-access" },
  { i: "cart", t: "Catch broken flows before your users do", d: "Run agents that click through your product continuously and flag the moment something breaks.", h: "/browsers" },
  { i: "tabs", t: "Research at a scale no human could", d: "Spin up concurrent browser sessions and read hundreds of pages in the time it takes to make coffee.", h: "/use-cases/web-data-extraction" },
  { i: "robot", t: "Unblock agents that get stuck", d: "When a workflow hits a form, a prompt or a login, keep a session alive so work can continue.", h: "/identity" },
  { i: "form", t: "Let agents fill in the blanks", d: "Applications, vendor portals and government forms completed with structured data you control.", h: "/use-cases/portal-filings" },
  { i: "watch", t: "Watch the whole web at once", d: "Track prices, job listings and product changes across thousands of pages automatically.", h: "/use-cases/records-verification" },
  { i: "data", t: "Move data at agent speed", d: "Collect files, pull records and process results across many sites at the same time.", h: "/use-cases/data-migration" },
];
const TILES = [["AI & Agents", "/industry/ai"], ["Healthcare", "/industry/healthcare"], ["Fintech", "/industry/fintech"], ["Go-to-market", "/industry/gtm"], ["Legal", "/industry/legal"], ["All use cases", "/use-cases"]];

export default function Home() {
  return (<>
    {/* 1 · Hero */}
    <section className="dots relative overflow-hidden">
      <div className="frame !border-transparent relative flex min-h-[calc(100vh-76px)] min-h-[640px] flex-col items-center px-4 pt-20 text-center lg:pt-28">
        <h1 className="rise max-w-4xl text-[clamp(2.3rem,5.8vw,4.9rem)] font-semibold leading-[1.12] tracking-tight text-white">
          <span className="hl bg-brand">Give your agents access to the whole web.</span>
        </h1>
        <p className="rise mt-12 max-w-xl text-xl font-medium leading-snug" style={{ animationDelay: ".1s" }}>AgentBrowser makes the web as reliable and programmable as APIs</p>
        <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: ".2s" }}>
          <Link href="/signup" className="btn btn-dark">Get API key <ChevronRight size={16} /></Link>
          <CopyButton text={AGENT_SETUP_PROMPT} label="Setup for agents" />
        </div>
        <Image src="/art/hero-mountains.png" alt="" width={1800} height={520} priority className="pixelated absolute bottom-0 left-0 w-full" />
      </div>
    </section>

    {/* 2 · Use the whole web like it's an API */}
    <GridStrip blocks={[{ col: 1.7, color: "#0000d6", h: 36 }, { col: 9.5, span: 2.5, color: "#00aaff", h: 38 }]} />
    <section className="hline"><div className="frame !border-t-0 pad grid lg:grid-cols-2">
      <div className="py-16 lg:py-24 lg:pr-12">
        <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-semibold tracking-tight"><span className="hl bg-cream">Use the whole web like it’s an API.</span></h2>
        <p className="mt-10 max-w-xs text-xl text-mute">The browser is the web’s native interface.</p>
        <p className="mt-6 max-w-sm text-xl text-mute">Now your agents can use it seamlessly to deliver new possibilities.</p>
        <p className="mono-label mt-14 !normal-case !tracking-normal text-[1.05rem]">Your <b className="bg-sky/60 px-1.5 font-normal">BRIDGE</b> between <b className="bg-sky/60 px-1.5 font-normal">AI</b> and the <b className="bg-sky/60 px-1.5 font-normal">DIGITAL WORLD</b></p>
        <ul className="mt-6 space-y-2.5 font-mono text-[15px]">{["Handles auth, flows, dynamic content", "Mirrors human interaction", "Adjusts to updates and changes", "Navigates unpredictable UI", "Works everywhere"].map((x) => <li key={x} className="flex items-center gap-3"><i className="h-4 w-4 bg-sky" />{x}</li>)}</ul>
      </div>
      <div className="flex items-center justify-center lg:border-l lg:border-line"><Image src="/art/retro-computer.png" alt="" width={720} height={600} className="pixelated drift w-full max-w-[620px]" /></div>
    </div></section>

    {/* 3 · Anything you can do in a browser */}
    <section className="hline"><div className="frame pad py-20">
      <h2 className="max-w-3xl text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-[1.1] tracking-tight">Anything <span className="text-brand">you can do</span> in a browser, your agent can too</h2>
      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((c) => (
          <article key={c.t} className="group flex flex-col">
            <div className="h-[300px] overflow-hidden bg-white">{ILLUS[c.i]}</div>
            <h3 className="mt-8 text-[1.45rem] font-semibold leading-tight">{c.t}</h3>
            <p className="mt-5 flex-1 text-[1.12rem] leading-snug text-mute">{c.d}</p>
            <Link href={c.h} className="link-cta mt-8">Get started <span>▶</span></Link>
          </article>))}
      </div>
    </div></section>

    {/* 4 · Teams building beyond the API */}
    <section className="hline"><div className="frame pad py-16">
      <p className="text-[1.4rem] font-semibold">Teams building beyond the API</p>
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map(([t, h]) => <Link key={t} href={h} className="flex h-[108px] items-center justify-between bg-[#f6f5f1] px-10 text-3xl font-semibold tracking-tight transition hover:bg-cream"><span className="w-full text-center">{t}</span><span className="text-xs">▶</span></Link>)}
      </div>
    </div></section>

    {/* 5 · See what agents can do */}
    <section className="hline"><div className="frame pad py-24">
      <h2 className="text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold tracking-tight">See what <span className="text-brand">agents can do</span> on the web.</h2>
      <p className="mt-6 max-w-3xl text-xl font-medium">From login to task completion, AgentBrowser powers agents that reliably operate on the web.</p>
      <div className="mt-16"><HomeTabs /></div>
    </div></section>

    {/* 6 · Three capabilities */}
    <section className="hline"><div className="frame pad py-20">
      <div className="grid gap-10 md:grid-cols-3">
        {[["Browsers", "Launch an isolated cloud browser in one call, configure its region and lifetime, and prepare it to run tasks across the web."], ["Agents", "Plug in any agent framework and let it interpret pages, make decisions and drive interactions autonomously."], ["Dashboard", "Start sessions, run extractions and watch usage live. Go from navigation to action and see the results directly in the browser."]].map(([t, d]) => (
          <div key={t}><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-4 max-w-sm text-lg">{d}</p></div>))}
      </div>
    </div></section>

    <CtaBand />

    {/* 8 · Don't use the web. Scale it. */}
    <section className="hline"><div className="frame pad grid lg:grid-cols-2">
      <div className="flex min-h-[420px] flex-col justify-end py-14 lg:border-r lg:border-line">
        <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.1] tracking-tight"><span className="hl bg-pinkl">Don’t use the web.<br />Scale it.</span></h2>
      </div>
      <div className="dots relative min-h-[320px] overflow-hidden"><Image src="/art/hero-mountains.png" alt="" fill className="pixelated object-cover object-bottom" /></div>
    </div></section>
    <section className="hline"><div className="frame pad py-16 grid gap-10 md:grid-cols-3">
      {[["Parallel", "Run as many sessions as your plan allows, all tracked in one place."], ["Metered", "Every fetch, extraction and session is written to a credit ledger."], ["Controlled", "Keys, limits and regions you set, enforced by the platform."]].map(([t, d]) => <div key={t} className="border-t-2 border-lav pt-5"><div className="mono-label text-brand">{t}</div><p className="mt-3 text-xl">{d}</p></div>)}
    </div></section>

    {/* 9 · Banner + built for */}
    <section className="hline"><div className="frame !border-b-0 pad !pr-0 pt-8">
      <div className="flex items-stretch overflow-hidden"><h2 className="bg-lav px-2 text-[clamp(2rem,8vw,7rem)] font-semibold leading-[1.05] tracking-tighter">Years of clicking, saved</h2><div className="hidden flex-1 bg-[url('/art/strip.png')] bg-cover [image-rendering:pixelated] md:block" /></div>
    </div></section>
    <section className="hline"><div className="frame pad py-20">
      <h3 className="text-[1.9rem] font-semibold">Built for</h3>
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {[["Developers", "REST API + SDK-ready JSON", "bg-pinkc"], ["Teams", "Shared plans, scoped keys", "bg-mist"], ["Agents", "Structured, validated output", "bg-cream"], ["Any public site", "Sessions, fetch & extraction", "bg-sky"]].map(([v, l, bg]) => <div key={v} className={`${bg} p-6 pb-5`}><div className="text-4xl font-semibold tracking-tight">{v}</div><div className="mono-label mt-12">{l}</div></div>)}
      </div>
    </div></section>

    {/* 10 · Pricing teaser */}
    <section className="hline"><div className="frame pad py-20">
      <h2 className="text-[clamp(1.9rem,3.2vw,2.9rem)] font-semibold tracking-tight"><span className="hl bg-cream">Simple plans. Real limits.</span></h2>
      <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => <div key={p.id} className="bg-white p-7"><div className="mono-label text-mute">{p.name}</div><div className="mt-4 text-5xl font-semibold tracking-tight">${p.price}<span className="text-lg font-normal text-mute">/mo</span></div><p className="mt-4 text-mute">{p.credits.toLocaleString()} credits · {p.sessions} concurrent</p></div>)}
      </div>
      <Link href="/pricing" className="link-cta mt-8">Compare plans <ArrowRight size={14} /></Link>
    </div></section>
  </>);
}
