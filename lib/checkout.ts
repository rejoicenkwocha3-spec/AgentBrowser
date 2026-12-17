/** Stripe Payment Links accept client_reference_id + prefilled_email, which the verified webhook uses to credit the right account. */
export function checkoutUrl(link: string, user?: { id: string; email?: string | null } | null) {
  if (!link) return "/signup";
  if (!user) return `/signup?next=/dashboard/billing`;
  const u = new URL(link); u.searchParams.set("client_reference_id", user.id); if (user.email) u.searchParams.set("prefilled_email", user.email);
  return u.toString();
}
