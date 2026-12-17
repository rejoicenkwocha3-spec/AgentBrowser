import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
export const runtime = "nodejs";
const schema = z.object({ name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(200).optional(), message: z.string().min(5).max(5000) });
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  const db = await createClient();
  const { error } = await db.from("contact_messages").insert(parsed.data);
  if (error) return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
