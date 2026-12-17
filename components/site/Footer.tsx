import Link from "next/link";
import Image from "next/image";
import { FOOTER } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="frame pad !border-transparent grid gap-14 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <div className="inline-block bg-white p-6 [clip-path:polygon(0_0,78%_0,100%_22%,100%_100%,0_100%)]">
            <Image src="/logo.png" alt="AgentBrowser" width={230} height={130} loading="eager" />
          </div>
          <p className="mt-6 max-w-xs text-white/90">The web, as reliable and programmable as an API.</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {FOOTER.map((c) => (
            <div key={c.h}>
              <div className="mono-label mb-4 text-white/70">{c.h}</div>
              <ul className="space-y-2.5 text-lg font-medium">
                {c.l.map(([t, h]) => <li key={t}><Link href={h} className="hover:underline underline-offset-4">{t}</Link></li>)}
              </ul>
            </div>))}
        </div>
      </div>
      <div className="border-t border-white/30">
        <div className="frame pad !border-transparent flex flex-col gap-3 py-6 text-sm sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} AgentBrowser. All rights reserved.</span>
          <span className="flex gap-6"><Link href="/privacy" className="hover:underline">Privacy</Link><Link href="/terms" className="hover:underline">Terms</Link><Link href="/contact" className="hover:underline">Contact</Link></span>
        </div>
      </div>
    </footer>
  );
}
