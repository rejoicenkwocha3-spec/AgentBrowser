import { createHash, randomBytes } from "crypto";
import { createAdminClient } from "@/lib/supabase/server";
import { CREDIT_COST, planById } from "@/lib/plans";

export const hashKey = (k: string) => createHash("sha256").update(k).digest("hex");
export function generateKey() {
  const raw = "ab_live_" + randomBytes(24).toString("hex");
  return { raw, prefix: raw.slice(0, 12), hash: hashKey(raw) };
}
export const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };

/** Authenticate `Authorization: Bearer ab_live_...` (or x-api-key). Returns the owning user id + plan. */
export async function authenticateApiKey(req: Request) {
  const admin = createAdminClient();
  if (!admin) return { error: "Server is missing SUPABASE_SERVICE_ROLE_KEY", status: 503 as const };
  const h = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || req.headers.get("x-api-key") || "";
  if (!h.startsWith("ab_live_")) return { error: "Missing or malformed API key", status: 401 as const };
  const { data: key } = await admin.from("api_keys").select("id,user_id,revoked_at").eq("key_hash", hashKey(h)).maybeSingle();
  if (!key || key.revoked_at) return { error: "Invalid API key", status: 401 as const };
  await admin.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", key.id);
  const { data: sub } = await admin.from("subscriptions").select("plan,status").eq("user_id", key.user_id).maybeSingle();
  return { admin, userId: key.user_id as string, plan: planById(sub?.status === "active" ? sub.plan : "free") };
}

/** Throws-free credit gate + ledger write. */
export async function spend(admin: import("@supabase/supabase-js").SupabaseClient, userId: string, planCredits: number, kind: keyof typeof CREDIT_COST, meta?: object) {
  const { data } = await admin.from("usage_events").select("credits").eq("user_id", userId).gte("created_at", monthStart());
  const used = (data ?? []).reduce((a, r) => a + r.credits, 0);
  const cost = CREDIT_COST[kind];
  if (used + cost > planCredits) return { ok: false as const, used };
  await admin.from("usage_events").insert({ user_id: userId, kind, credits: cost, meta: meta ?? null });
  return { ok: true as const, used: used + cost };
}
