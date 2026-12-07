import { getAvailability } from "@/lib/server/availability";
import { internal, json, rateLimited } from "@/lib/server/http";
import { logError } from "@/lib/server/log";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";
import { dateSchema } from "@/lib/server/validation";

export async function GET(request: Request) {
  if (!rateLimit(`avail:${clientIp(request)}`, 120, 60_000)) return rateLimited();
  const date = new URL(request.url).searchParams.get("date") ?? "";
  const p = dateSchema.safeParse(date);
  if (!p.success) return json(400, { error: "validation", fields: { date: p.error.issues[0].message } });
  try {
    return json(200, await getAvailability(date));
  } catch (e) {
    logError("api.availability", e);
    return internal();
  }
}
