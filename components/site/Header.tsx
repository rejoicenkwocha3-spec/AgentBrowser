"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X, ChevronRight } from "lucide-react";
import { NAV } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-line">
      <div className="frame pad flex h-[76px] items-center justify-between gap-6" onMouseLeave={() => setDd(null)}>
        <Logo />
        <nav className="hidden lg:flex items-center gap-1 text-[1.02rem] font-medium">
          {NAV.map((n) => "items" in n ? (
            <div key={n.label} className="relative" onMouseEnter={() => setDd(n.label)}>
              <button className="flex items-center gap-1 px-4 py-2 hover:text-brand" aria-expanded={dd === n.label} onClick={() => setDd(dd === n.label ? null : n.label)}>
                {n.label}<ChevronDown size={14} className={`transition ${dd === n.label ? "rotate-180" : ""}`} />
              </button>
              {dd === n.label && (
                <div className="absolute left-0 top-full pt-2 rise" style={{ animationDuration: ".2s" }}>
                  <div className="w-[340px] border border-line bg-white p-2 shadow-[6px_6px_0_var(--color-lav)]">
                    {n.items.map((i) => (
                      <Link key={i.href} href={i.href} onClick={() => setDd(null)} className="block px-4 py-3 hover:bg-cream">
                        <div className="font-semibold">{i.label}</div><div className="text-sm text-mute">{i.d}</div>
                      </Link>))}
                  </div>
                </div>)}
            </div>
          ) : <Link key={n.label} href={n.href} className="px-4 py-2 hover:text-brand">{n.label}</Link>)}
        </nav>
        <div className="hidden lg:flex items-center gap-5 font-medium">
          <Link href="/login" className="hover:text-brand">Sign in</Link>
          <Link href="/signup" className="btn btn-dark">Get started <ChevronRight size={16} /></Link>
        </div>
        <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-line bg-white max-h-[80vh] overflow-auto">
          <div className="pad py-4 space-y-1">
            {NAV.map((n) => "items" in n ? (
              <details key={n.label} className="group border-b border-line/60">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium">{n.label}<ChevronDown size={16} className="group-open:rotate-180 transition" /></summary>
                <div className="pb-2 pl-3">{n.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-mute">{i.label}</Link>)}</div>
              </details>
            ) : <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3 font-medium">{n.label}</Link>)}
            <div className="flex gap-3 pt-4">
              <Link href="/login" className="btn btn-soft flex-1 justify-center">Sign in</Link>
              <Link href="/signup" className="btn btn-dark flex-1 justify-center">Get started</Link>
            </div>
          </div>
        </div>)}
    </header>
  );
}
