"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TABS = [
  { k: "Fetch API", d: "Read any public page as clean JSON: title, text and links, from a single call.", href: "/web-apis", code: `POST /api/v1/fetch\n{ "url": "https://example.com" }\n\n→ 200\n{\n  "status": 200,\n  "title": "Example Domain",\n  "text": "This domain is for use in…",\n  "links": [{ "text": "More information", "href": "https://iana.org/…" }]\n}` },
  { k: "Extract API", d: "Describe the data you want. Get validated JSON built from the page's real content.", href: "/web-apis", code: `POST /api/v1/extract\n{\n  "url": "https://example.com/pricing",\n  "prompt": "Each plan: name, monthly price"\n}\n\n→ 200\n{ "result": [\n  { "name": "Starter", "price": 47 },\n  { "name": "Growth",  "price": 57 }\n] }` },
  { k: "Browser sessions", d: "Isolated cloud sessions with region, timeout and keep-alive controls and a full lifecycle.", href: "/browsers", code: `POST /api/v1/sessions\n{ "region": "us-east", "timeout": 600 }\n\n→ 200\n{\n  "id": "0b6f…",\n  "status": "running",\n  "region": "us-east",\n  "timeout_s": 600\n}` },
  { k: "API keys & usage", d: "Scoped keys, hashed at rest, with a per-event credit ledger you can audit any time.", href: "/identity", code: `# Every call is metered\nsession  → 10 credits\nfetch    →  1 credit\nextract  →  5 credits\n\nGET /dashboard/usage\n  used  1,240 / 15,000 credits\n  plan  Growth` },
];
export function HomeTabs() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        {TABS.map((x, n) => (
          <button key={x.k} onClick={() => setI(n)} className={`block w-full border-t-2 py-6 text-left transition ${n === i ? "border-lav" : "border-transparent hover:border-line"}`}>
            <div className={`font-semibold ${n === i ? "text-ink" : "text-mute"}`}>{x.k}</div>
            {n === i && (<div className="rise"><p className="mt-4 max-w-md text-lg leading-snug">{x.d}</p><Link href={x.href} className="link-cta mt-6">Learn more <ArrowRight size={14} /></Link></div>)}
          </button>))}
      </div>
      <div className="relative min-h-[380px] bg-mist p-6 sm:p-10">
        <div className="mono-label mb-4 text-mute">{t.k}</div>
        <pre key={i} className="rise overflow-x-auto bg-ink p-6 font-mono text-[13px] leading-6 text-[#e8f0ff]">{t.code}<span className="blink text-brand">▍</span></pre>
      </div>
    </div>
  );
}
