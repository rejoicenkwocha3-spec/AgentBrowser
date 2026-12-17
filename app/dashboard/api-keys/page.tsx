import { getCtx } from "@/lib/dash";
import { revokeKey } from "../actions";
import { KeyForm } from "@/components/dash/Forms";
import { Card, PageHead, fmt } from "@/components/dash/ui";

export default async function Keys() {
  const c = await getCtx();
  const { data: keys } = await c.db.from("api_keys").select("*").order("created_at", { ascending: false });
  return (<>
    <PageHead title="API keys" sub="Use a key as a bearer token with the REST API. Keys are stored as hashes and shown only once." />
    <Card title="Create a key"><KeyForm /></Card>
    <Card title="Your keys" className="mt-6 overflow-x-auto">
      {(keys ?? []).length === 0 ? <p className="text-mute">No keys yet.</p> : <table className="w-full min-w-[560px] text-left text-sm"><thead className="text-mute"><tr><th className="pb-2">Name</th><th>Key</th><th>Created</th><th>Last used</th><th /></tr></thead><tbody>
        {keys!.map((k) => <tr key={k.id} className="border-t border-line"><td className="py-2.5 font-medium">{k.name}</td><td className="font-mono">{k.key_prefix}…</td><td>{fmt(k.created_at)}</td><td>{fmt(k.last_used_at)}</td>
          <td>{k.revoked_at ? <span className="text-mute">revoked</span> : <form action={revokeKey}><input type="hidden" name="id" value={k.id} /><button className="text-brand underline">Revoke</button></form>}</td></tr>)}</tbody></table>}
    </Card>
  </>);
}
