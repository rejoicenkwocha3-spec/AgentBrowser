import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { planFromAmount } from "@/lib/plans";
export const runtime = "nodejs";

/** Verifies Stripe's signature (HMAC-SHA256, 5-minute tolerance) – payment is only trusted from here, never from a redirect. */
function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts["t"]; const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const admin = createAdminClient();
  if (!secret || !admin) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature") ?? "", secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const event = JSON.parse(raw);
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object;
    if (s.payment_status !== "paid") return NextResponse.json({ received: true });
    const plan = planFromAmount(s.amount_total);
    let userId = (s.client_reference_id as string | null) ?? null;
    if (!userId && s.customer_details?.email) { // fallback: match the checkout email to a registered account
      const { data: prof } = await admin.from("profiles").select("id").ilike("email", s.customer_details.email).maybeSingle();
      userId = prof?.id ?? null;
    }
    if (plan && userId) {
      await admin.from("subscriptions").upsert({ user_id: userId, plan, status: "active", stripe_session_id: s.id, stripe_customer_email: s.customer_details?.email ?? null, amount_total: s.amount_total, updated_at: new Date().toISOString() });
      await admin.from("notifications").insert({ user_id: userId, title: `Plan upgraded to ${plan}`, body: "Your payment was confirmed. New limits are active." });
    }
  }
  return NextResponse.json({ received: true });
}
