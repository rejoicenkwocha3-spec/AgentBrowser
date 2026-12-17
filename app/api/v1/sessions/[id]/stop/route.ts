import { withApiKey } from "@/lib/route-helpers";
import { stopSession } from "@/lib/services";
export const runtime = "nodejs";
export const POST = (req: Request, { params }: { params: Promise<{ id: string }> }) =>
  withApiKey(req, async (c) => stopSession(c, (await params).id));
