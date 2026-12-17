"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MonitorPlay, Wrench, KeyRound, BarChart3, CreditCard, Bell, Settings, LogOut } from "lucide-react";
import { Logo } from "@/components/site/Logo";

const ITEMS = [
  ["/dashboard", "Overview", LayoutDashboard], ["/dashboard/sessions", "Sessions", MonitorPlay], ["/dashboard/tools", "Fetch & Extract", Wrench],
  ["/dashboard/api-keys", "API keys", KeyRound], ["/dashboard/usage", "Usage", BarChart3], ["/dashboard/billing", "Billing", CreditCard],
  ["/dashboard/notifications", "Notifications", Bell], ["/dashboard/settings", "Settings", Settings],
] as const;

export function Sidebar({ email, plan, unread }: { email: string; plan: string; unread: number }) {
  const path = usePathname();
  const nav = ITEMS.map(([h, l, I]) => {
    const active = h === "/dashboard" ? path === h : path.startsWith(h);
    return (<Link key={h} href={h} className={`flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium transition ${active ? "bg-ink text-white" : "hover:bg-mist"}`}><I size={17} />{l}{l === "Notifications" && unread > 0 && <span className="ml-auto bg-brand px-1.5 text-xs text-white">{unread}</span>}</Link>);
  });
  return (<>
    <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-white p-5 lg:flex">
      <Logo size={30} />
      <nav className="mt-8 flex-1 space-y-1">{nav}</nav>
      <div className="border-t border-line pt-4 text-sm"><div className="truncate font-medium">{email}</div><div className="mono-label mt-1 text-brand">{plan} plan</div>
        <form action="/auth/signout" method="post"><button className="mt-3 flex items-center gap-2 text-mute hover:text-ink"><LogOut size={15} />Sign out</button></form></div>
    </aside>
    <div className="sticky top-0 z-30 border-b border-line bg-white lg:hidden">
      <div className="flex items-center justify-between px-4 py-3"><Logo size={28} /><form action="/auth/signout" method="post"><button className="text-sm text-mute">Sign out</button></form></div>
      <nav className="flex gap-1 overflow-x-auto px-2 pb-2">{ITEMS.map(([h, l]) => { const a = h === "/dashboard" ? path === h : path.startsWith(h); return <Link key={h} href={h} className={`whitespace-nowrap px-3 py-1.5 text-sm ${a ? "bg-ink text-white" : "bg-mist"}`}>{l}</Link>; })}</nav>
    </div>
  </>);
}
