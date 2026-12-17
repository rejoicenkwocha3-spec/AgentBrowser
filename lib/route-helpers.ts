import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { authenticateApiKey } from "@/lib/api-auth";
import { HttpError } from "@/lib/services";

export async function withApiKey(req: Request, fn: (c: { db: any; userId: string; plan: any; source: "api" }) => Promise<unknown>) {
  const auth = await authenticateApiKey(req);
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try { return NextResponse.json(await fn({ db: auth.admin, userId: auth.userId, plan: auth.plan, source: "api" })); }
  catch (e) {
    if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
    if (e instanceof ZodError) return NextResponse.json({ error: "Invalid request", issues: e.issues.map((i) => `${i.path.join(".")}: ${i.message}`) }, { status: 400 });
    console.error(e); return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
export const body = async (req: Request) => { try { return await req.json(); } catch { return {}; } };
