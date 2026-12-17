import { withApiKey, body } from "@/lib/route-helpers";
import { createSession, expireSessions } from "@/lib/services";
export const runtime = "nodejs";
export const POST = (req: Request) => withApiKey(req, async (c) => createSession(c, await body(req)));
export const GET = (req: Request) => withApiKey(req, async (c) => {
  await expireSessions(c.db, c.userId);
  const { data } = await c.db.from("browser_sessions").select("*").eq("user_id", c.userId).order("created_at", { ascending: false }).limit(50);
  return { sessions: data ?? [] };
});
