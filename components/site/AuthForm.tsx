"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY = { login: ["Sign in", "Welcome back."], signup: ["Get started", "Create your account."], forgot: ["Reset password", "We’ll email you a reset link."], reset: ["Choose a new password", "Enter a new password for your account."] } as const;

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [info, setInfo] = useState("");
  const next = (() => { const n = sp.get("next") || "/dashboard"; return n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard"; })();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setInfo(""); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get("email") || ""); const password = String(f.get("password") || "");
    const sb = createClient(); const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`, data: { full_name: String(f.get("name") || ""), company: String(f.get("company") || "") } } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); } else setInfo("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace("/dashboard"); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (<>
    <div className="mono-label text-brand">{COPY[mode][0]}</div>
    <h1 className="mt-3 text-4xl font-semibold tracking-tight">{COPY[mode][1]}</h1>
    <form onSubmit={submit} className="mt-8 space-y-4">
      {mode === "signup" && <><input name="name" placeholder="Full name" autoComplete="name" className="field" /><input name="company" placeholder="Company (optional)" autoComplete="organization" className="field" /></>}
      {mode !== "reset" && <input name="email" type="email" required placeholder="Email" autoComplete="email" className="field" />}
      {mode !== "forgot" && <input name="password" type="password" required minLength={mode === "login" ? 1 : 8} placeholder="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} className="field" />}
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      {info && <p role="status" className="bg-cream p-3 text-sm">{info}</p>}
      <button disabled={busy} className="btn btn-dark w-full justify-center disabled:opacity-60">{busy ? "Please wait…" : COPY[mode][0]}</button>
    </form>
    <div className="mt-6 space-y-2 text-sm text-mute">
      {mode === "login" && <><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="underline" href="/signup">Get started</Link></p></>}
      {mode === "signup" && <p>Already have an account? <Link className="underline" href="/login">Sign in</Link></p>}
      {mode === "forgot" && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
    </div>
  </>);
}
