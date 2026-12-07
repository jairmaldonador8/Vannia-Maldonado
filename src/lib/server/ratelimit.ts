// Limitador en memoria (ventana deslizante). En serverless cada instancia tiene su
// propio contador: es una defensa "mejor esfuerzo" contra rafagas. El limite duro por
// telefono vive en la base de datos (MAX_ACTIVE_BOOKINGS_PER_PHONE) y el slot unico
// evita duplicados aunque este limitador se evada.

const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return true;
}

export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  return xff?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export function __resetRateLimit() {
  hits.clear();
}
