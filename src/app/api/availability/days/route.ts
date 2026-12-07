import { getMonthDays } from "@/lib/server/availability";
import { internal, json, rateLimited } from "@/lib/server/http";
import { logError } from "@/lib/server/log";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";
import { monthSchema } from "@/lib/server/validation";

export async function GET(request: Request) {
  if (!rateLimit(`avail:${clientIp(request)}`, 120, 60_000)) return rateLimited();
  const month = new URL(request.url).searchParams.get("month") ?? "";
  const p = monthSchema.safeParse(month);
  if (!p.success) return json(400, { error: "validation", fields: { month: p.error.issues[0].message } });
  try {
    return json(200, await getMonthDays(month));
  } catch (e) {
    logError("api.availability_days", e);
    return internal();
  }
}
