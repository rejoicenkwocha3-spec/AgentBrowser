import type { Metadata } from "next";
import { getCtx } from "@/lib/dash";
import { Sidebar } from "@/components/dash/Sidebar";
export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const c = await getCtx();
  const { count } = await c.db.from("notifications").select("id", { count: "exact", head: true }).eq("read", false);
  return (
    <div className="flex min-h-screen flex-col bg-[#fafbfd] lg:flex-row">
      <Sidebar email={c.user.email ?? ""} plan={c.plan.name} unread={count ?? 0} />
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>);
}
