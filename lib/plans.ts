export type PlanId = "free" | "starter" | "growth" | "scale" | "enterprise";
export const CREDIT_COST = { session: 10, fetch: 1, extract: 5 } as const;
export const PLANS = [
  { id: "free", name: "Free", price: 0, credits: 200, sessions: 1, retention: "1 day", blurb: "Kick the tires. No card required.", link: "" },
  { id: "starter", name: "Starter", price: 47, credits: 5000, sessions: 5, retention: "7 days", blurb: "For solo builders shipping their first agent.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "growth", name: "Growth", price: 57, credits: 15000, sessions: 25, retention: "14 days", blurb: "For small teams running agents every day.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", popular: true },
  { id: "scale", name: "Scale", price: 97, credits: 50000, sessions: 100, retention: "30 days", blurb: "For production workloads and parallel fleets.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
] as const;
export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
/** Map Stripe amount (cents) -> plan. Used by the verified webhook. */
export const planFromAmount = (cents: number): PlanId | null =>
  ({ 4700: "starter", 5700: "growth", 9700: "scale" } as Record<number, PlanId>)[cents] ?? null;
