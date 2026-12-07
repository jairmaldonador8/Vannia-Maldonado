export function maskPhone(p: string): string {
  return p.length > 4 ? `${"*".repeat(p.length - 4)}${p.slice(-4)}` : "****";
}

export function logInfo(event: string, data: Record<string, unknown> = {}) {
  console.info(`[booking] ${event}`, JSON.stringify(data));
}

export function logError(event: string, err: unknown, data: Record<string, unknown> = {}) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`[booking] ${event}`, JSON.stringify({ ...data, error: message }));
}
