"use server";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { getCtx } from "@/lib/dash";
import { generateKey } from "@/lib/api-auth";
import { HttpError, createSession, extractInput, runExtract, runFetch, stopSession } from "@/lib/services";

export type State = { ok?: boolean; error?: string; data?: unknown; rawKey?: string } | null;
const fail = (e: unknown): State => {
  if (e instanceof HttpError) return { error: e.message };
  if (e instanceof ZodError) return { error: e.issues.map((i) => i.message).join("; ") };
  console.error(e); return { error: "Something went wrong. Please try again." };
};
const obj = (f: FormData) => Object.fromEntries(f);

export async function launchSession(_: State, f: FormData): Promise<State> {
  try { const c = await getCtx(); const d = obj(f); await createSession(c, { ...d, keepAlive: d.keepAlive === "on" }); revalidatePath("/dashboard", "layout"); return { ok: true }; } catch (e) { return fail(e); }
}
export async function stopSessionAction(f: FormData) {
  try { const c = await getCtx(); await stopSession(c, String(f.get("id"))); } catch (e) { console.error(e); }
  revalidatePath("/dashboard", "layout");
}
export async function fetchAction(_: State, f: FormData): Promise<State> {
  try { const c = await getCtx(); const d = await runFetch(c, obj(f)); revalidatePath("/dashboard", "layout"); return { ok: true, data: d }; } catch (e) { return fail(e); }
}
export async function extractAction(_: State, f: FormData): Promise<State> {
  try { const c = await getCtx(); extractInput.parse(obj(f)); const d = await runExtract(c, obj(f)); revalidatePath("/dashboard", "layout"); return { ok: true, data: d }; } catch (e) { revalidatePath("/dashboard", "layout"); return fail(e); }
}
export async function createKey(_: State, f: FormData): Promise<State> {
  try {
    const c = await getCtx(); const name = String(f.get("name") || "").trim();
    if (!name || name.length > 80) return { error: "Give the key a name (max 80 characters)." };
    const { count } = await c.db.from("api_keys").select("id", { count: "exact", head: true }).is("revoked_at", null);
    if ((count ?? 0) >= 10) return { error: "You can have at most 10 active keys. Revoke one first." };
    const k = generateKey();
    const { error } = await c.db.from("api_keys").insert({ user_id: c.userId, name, key_prefix: k.prefix, key_hash: k.hash });
    if (error) return { error: error.message };
    revalidatePath("/dashboard/api-keys"); return { ok: true, rawKey: k.raw };
  } catch (e) { return fail(e); }
}
export async function revokeKey(f: FormData) {
  const c = await getCtx();
  await c.db.from("api_keys").update({ revoked_at: new Date().toISOString() }).eq("id", String(f.get("id"))).eq("user_id", c.userId);
  revalidatePath("/dashboard/api-keys");
}
export async function markAllRead() {
  const c = await getCtx(); await c.db.from("notifications").update({ read: true }).eq("user_id", c.userId).eq("read", false);
  revalidatePath("/dashboard", "layout");
}
export async function updateProfile(_: State, f: FormData): Promise<State> {
  const c = await getCtx();
  const { error } = await c.db.from("profiles").update({ full_name: String(f.get("full_name") || "").slice(0, 120), company: String(f.get("company") || "").slice(0, 120) }).eq("id", c.userId);
  if (error) return { error: error.message };
  revalidatePath("/dashboard", "layout"); return { ok: true };
}
