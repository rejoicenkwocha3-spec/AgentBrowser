import Link from "next/link";
import { getCtx } from "@/lib/dash";
import { ProfileForm } from "@/components/dash/Forms";
import { Card, PageHead } from "@/components/dash/ui";
export default async function Settings() {
  const c = await getCtx();
  const { data: p } = await c.db.from("profiles").select("full_name,company").eq("id", c.userId).maybeSingle();
  return (<><PageHead title="Settings" sub={c.user.email ?? ""} />
    <div className="grid gap-6 xl:grid-cols-2">
      <Card title="Profile"><ProfileForm name={p?.full_name ?? ""} company={p?.company ?? ""} /></Card>
      <Card title="Security"><p className="text-mute">Change your password by requesting a reset link.</p><Link href="/forgot-password" className="btn btn-soft mt-4">Reset password</Link>
        <form action="/auth/signout" method="post" className="mt-6"><button className="btn btn-dark">Sign out</button></form></Card>
    </div></>);
}
