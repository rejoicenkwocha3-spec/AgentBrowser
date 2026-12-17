import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { planFor } from "@/lib/services";
import { monthStart } from "@/lib/api-auth";

export async function getCtx() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  const { data: sub } = await db.from("subscriptions").select("*").eq("user_id", user.id).maybeSingle();
  const plan = planFor(sub?.plan, sub?.status);
  return { db, user, sub, plan, userId: user.id, source: "dashboard" as const };
}
export async function creditsUsed(db: Awaited<ReturnType<typeof createClient>>, userId: string) {
  const { data } = await db.from("usage_events").select("kind,credits,created_at").eq("user_id", userId).gte("created_at", monthStart());
  const rows = data ?? [];
  return { rows, used: rows.reduce((a, r) => a + r.credits, 0) };
}
