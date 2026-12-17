import { getCtx } from "@/lib/dash";
import { markAllRead } from "../actions";
import { Card, PageHead, fmt } from "@/components/dash/ui";
export default async function Notifications() {
  const c = await getCtx();
  const { data } = await c.db.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (<><PageHead title="Notifications"><form action={markAllRead}><button className="btn btn-soft">Mark all read</button></form></PageHead>
    <Card>{(data ?? []).length === 0 ? <p className="text-mute">You’re all caught up.</p> : <ul className="divide-y divide-line">{data!.map((n) => <li key={n.id} className="py-4"><div className="flex items-center gap-2 font-semibold">{!n.read && <i className="h-2 w-2 rounded-full bg-brand" />}{n.title}<span className="ml-auto text-xs font-normal text-mute">{fmt(n.created_at)}</span></div><p className="mt-1 text-mute">{n.body}</p></li>)}</ul>}</Card></>);
}
