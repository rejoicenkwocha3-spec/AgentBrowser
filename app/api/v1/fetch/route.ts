import { withApiKey, body } from "@/lib/route-helpers";
import { runFetch } from "@/lib/services";
export const runtime = "nodejs";
export const POST = (req: Request) => withApiKey(req, async (c) => runFetch(c, await body(req)));
