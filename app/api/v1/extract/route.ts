import { withApiKey, body } from "@/lib/route-helpers";
import { runExtract } from "@/lib/services";
export const runtime = "nodejs";
export const maxDuration = 60;
export const POST = (req: Request) => withApiKey(req, async (c) => runExtract(c, await body(req)));
