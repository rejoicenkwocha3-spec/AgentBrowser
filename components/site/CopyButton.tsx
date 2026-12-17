"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button className="btn btn-soft" onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); } catch {} }}>
      {ok ? "Copied!" : label} {ok ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}
