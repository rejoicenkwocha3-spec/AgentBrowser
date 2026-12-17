import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function GET(req: Request) {
  const url = new URL(req.url); const code = url.searchParams.get("code");
  const n = url.searchParams.get("next") || "/dashboard"; const next = n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard";
  if (code) { const { error } = await (await createClient()).auth.exchangeCodeForSession(code); if (!error) return NextResponse.redirect(new URL(next, url.origin)); }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}
