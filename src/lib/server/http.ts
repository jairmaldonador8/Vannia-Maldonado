export function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export const rateLimited = () => json(429, { error: "rate_limited" });
export const internal = () => json(500, { error: "internal" });
