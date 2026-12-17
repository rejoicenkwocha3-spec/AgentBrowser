"use client";
import { useState } from "react";
export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
    const j = await res.json().catch(() => ({})); if (res.ok) setState("done"); else { setMsg(j.error || "Something went wrong."); setState("error"); }
  }
  if (state === "done") return <div className="bg-cream p-8"><h3 className="text-2xl font-semibold">Thanks, we’ve got it.</h3><p className="mt-2 text-mute">Our team will reply to your email shortly.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mono-label">Name *</span><input name="name" required className="field mt-2" /></label><label className="block"><span className="mono-label">Work email *</span><input name="email" type="email" required className="field mt-2" /></label></div>
      <label className="block"><span className="mono-label">Company</span><input name="company" className="field mt-2" /></label>
      <label className="block"><span className="mono-label">How can we help? *</span><textarea name="message" required minLength={5} rows={6} className="field mt-2" /></label>
      {state === "error" && <p role="alert" className="text-sm text-red-600">{msg}</p>}
      <button disabled={state === "sending"} className="btn btn-dark disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>);
}
