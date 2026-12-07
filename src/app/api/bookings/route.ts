import { createBooking } from "@/lib/server/bookings";
import { internal, json, rateLimited } from "@/lib/server/http";
import { logError } from "@/lib/server/log";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";

export async function POST(request: Request) {
  // 5 intentos por IP cada 10 minutos (mejor esfuerzo en serverless).
  if (!rateLimit(`book:${clientIp(request)}`, 5, 10 * 60_000)) return rateLimited();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "validation", fields: { body: "JSON no válido." } });
  }
  try {
    const r = await createBooking(body);
    return json(r.status, r.body);
  } catch (e) {
    logError("api.bookings", e);
    return internal();
  }
}
