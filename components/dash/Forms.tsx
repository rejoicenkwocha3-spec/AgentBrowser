"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { State } from "@/app/dashboard/actions";
import { launchSession, fetchAction, extractAction, createKey, updateProfile } from "@/app/dashboard/actions";

export function Submit({ children, className = "btn btn-dark" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button disabled={pending} className={`${className} disabled:opacity-60`}>{pending ? "Working…" : children}</button>;
}
const Msg = ({ s, ok }: { s: State; ok?: string }) => s?.error ? <p role="alert" className="text-sm text-red-600">{s.error}</p> : s?.ok && ok ? <p role="status" className="text-sm text-green-700">{ok}</p> : null;
const Json = ({ v }: { v: unknown }) => <pre className="mt-4 max-h-[420px] overflow-auto bg-ink p-4 font-mono text-xs leading-5 text-[#e8f0ff]">{JSON.stringify(v, null, 2)}</pre>;

export function LaunchForm({ projects, disabled }: { projects: { id: string; name: string }[]; disabled?: boolean }) {
  const [s, a] = useActionState(launchSession, null);
  return (
    <form action={a} className="grid gap-4 md:grid-cols-2">
      <label className="block"><span className="mono-label">Start URL (optional)</span><input name="startUrl" type="url" placeholder="https://example.com" className="field mt-2" /></label>
      <label className="block"><span className="mono-label">Region</span><select name="region" className="field mt-2"><option value="us-east">US East</option><option value="us-west">US West</option><option value="eu-west">EU West</option><option value="ap-southeast">Asia Pacific</option></select></label>
      <label className="block"><span className="mono-label">Timeout (seconds)</span><input name="timeout" type="number" min={30} max={21600} defaultValue={300} className="field mt-2" /></label>
      <label className="block"><span className="mono-label">Project</span><select name="projectId" className="field mt-2">{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
      <label className="flex items-center gap-2"><input type="checkbox" name="keepAlive" /> Keep alive</label>
      <div className="flex items-center gap-4 md:col-span-2"><Submit className="btn btn-brand">{disabled ? "Launch (limit check)" : "Launch session"}</Submit><Msg s={s} ok="Session launched." /></div>
    </form>);
}
export function FetchForm() {
  const [s, a] = useActionState(fetchAction, null);
  return (<form action={a} className="space-y-3"><div className="flex flex-col gap-3 sm:flex-row"><input name="url" type="url" required placeholder="https://example.com" className="field" /><Submit>Fetch · 1 credit</Submit></div><Msg s={s} />{s?.data ? <Json v={s.data} /> : null}</form>);
}
export function ExtractForm() {
  const [s, a] = useActionState(extractAction, null);
  return (<form action={a} className="space-y-3"><input name="url" type="url" required placeholder="https://example.com/pricing" className="field" /><textarea name="prompt" required minLength={3} rows={3} placeholder="e.g. List every plan with its name and monthly price" className="field" /><div className="flex items-center gap-4"><Submit>Extract · 5 credits</Submit></div><Msg s={s} />{s?.data ? <Json v={(s.data as { result: unknown }).result} /> : null}</form>);
}
export function KeyForm() {
  const [s, a] = useActionState(createKey, null);
  return (<div><form action={a} className="flex flex-col gap-3 sm:flex-row"><input name="name" required maxLength={80} placeholder="Key name, e.g. production-agent" className="field" /><Submit className="btn btn-brand">Create key</Submit></form><div className="mt-3"><Msg s={s} /></div>
    {s?.rawKey && <div className="mt-4 border-2 border-brand bg-cream p-4"><p className="text-sm font-semibold">Copy this key now. You won’t be able to see it again.</p><code className="mt-2 block break-all bg-white p-3 font-mono text-sm">{s.rawKey}</code></div>}</div>);
}
export function ProfileForm({ name, company }: { name: string; company: string }) {
  const [s, a] = useActionState(updateProfile, null);
  return (<form action={a} className="max-w-md space-y-3"><input name="full_name" defaultValue={name} placeholder="Full name" className="field" /><input name="company" defaultValue={company} placeholder="Company" className="field" /><div className="flex items-center gap-4"><Submit>Save changes</Submit><Msg s={s} ok="Saved." /></div></form>);
}
