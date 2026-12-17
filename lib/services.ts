import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { spend } from "@/lib/api-auth";
import { fetchPage, geminiExtract } from "@/lib/fetcher";
import { type PlanId, PLANS, planById } from "@/lib/plans";

export class HttpError extends Error { constructor(public status: number, msg: string) { super(msg); } }
type Ctx = { db: SupabaseClient; userId: string; plan: ReturnType<typeof planById>; source: "api" | "dashboard" };

const urlSchema = z.string().url().max(2000).refine((u) => /^https?:\/\//i.test(u), "URL must be http(s)");
export const sessionInput = z.object({
  startUrl: urlSchema.optional().or(z.literal("")).transform((v) => v || undefined),
  region: z.enum(["us-east", "us-west", "eu-west", "ap-southeast"]).default("us-east"),
  keepAlive: z.coerce.boolean().default(false),
  timeout: z.coerce.number().int().min(30).max(21600).default(300),
  projectId: z.string().uuid().optional().or(z.literal("")).transform((v) => v || undefined),
});
export const fetchInput = z.object({ url: urlSchema });
export const extractInput = z.object({ url: urlSchema, prompt: z.string().min(3).max(2000) });

export async function expireSessions(db: SupabaseClient, userId: string) {
  const { data } = await db.from("browser_sessions").select("id,started_at,timeout_s").eq("user_id", userId).eq("status", "running");
  const now = Date.now();
  const stale = (data ?? []).filter((s) => new Date(s.started_at).getTime() + s.timeout_s * 1000 < now).map((s) => s.id);
  if (stale.length) await db.from("browser_sessions").update({ status: "completed", ended_at: new Date().toISOString() }).in("id", stale);
}

export async function createSession(c: Ctx, raw: unknown) {
  const input = sessionInput.parse(raw);
  await expireSessions(c.db, c.userId);
  const { count } = await c.db.from("browser_sessions").select("id", { count: "exact", head: true }).eq("user_id", c.userId).eq("status", "running");
  if ((count ?? 0) >= c.plan.sessions) throw new HttpError(429, `Concurrent session limit reached for the ${c.plan.name} plan (${c.plan.sessions}).`);
  const s = await spend(c.db, c.userId, c.plan.credits, "session", { source: c.source });
  if (!s.ok) throw new HttpError(402, `Monthly credits exhausted on the ${c.plan.name} plan. Upgrade to continue.`);
  const id = crypto.randomUUID();
  const fleet = process.env.BROWSER_FLEET_URL;
  const { data, error } = await c.db.from("browser_sessions").insert({
    id, user_id: c.userId, project_id: input.projectId ?? null, region: input.region, start_url: input.startUrl ?? null,
    keep_alive: input.keepAlive, timeout_s: input.timeout, source: c.source,
    connect_url: fleet ? `${fleet.replace(/\/$/, "")}/connect?session=${id}` : null,
  }).select().single();
  if (error) throw new HttpError(500, error.message);
  return data;
}

export async function stopSession(c: Ctx, id: string) {
  const { data, error } = await c.db.from("browser_sessions").update({ status: "stopped", ended_at: new Date().toISOString() })
    .eq("id", id).eq("user_id", c.userId).eq("status", "running").select().maybeSingle();
  if (error) throw new HttpError(500, error.message);
  if (!data) throw new HttpError(404, "Running session not found");
  return data;
}

export async function runFetch(c: Ctx, raw: unknown) {
  const { url } = fetchInput.parse(raw);
  const s = await spend(c.db, c.userId, c.plan.credits, "fetch", { url, source: c.source });
  if (!s.ok) throw new HttpError(402, `Monthly credits exhausted on the ${c.plan.name} plan.`);
  try { return await fetchPage(url); } catch (e) { throw new HttpError(422, e instanceof Error ? e.message : "Fetch failed"); }
}

export async function runExtract(c: Ctx, raw: unknown) {
  const { url, prompt } = extractInput.parse(raw);
  if (!process.env.GEMINI_API_KEY) throw new HttpError(503, "AI extraction is not configured on this server (GEMINI_API_KEY missing).");
  const s = await spend(c.db, c.userId, c.plan.credits, "extract", { url, source: c.source });
  if (!s.ok) throw new HttpError(402, `Monthly credits exhausted on the ${c.plan.name} plan.`);
  let page, result, error: string | null = null;
  try { page = await fetchPage(url); result = await geminiExtract(page, prompt); }
  catch (e) { error = e instanceof Error ? e.message : "Extraction failed"; }
  const { data } = await c.db.from("extractions").insert({
    user_id: c.userId, url, prompt, result: result ?? null, page_title: page?.title ?? null,
    status: error ? "failed" : "completed", error, source: c.source,
  }).select().single();
  if (error) throw new HttpError(422, error);
  return data;
}

export const planFor = (id?: string | null, status?: string | null) => planById(status === "active" && id ? id : "free");
export type { PlanId };
export { PLANS };
