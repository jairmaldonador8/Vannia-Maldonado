import { createHmac, timingSafeEqual } from "node:crypto";
import { getConfig } from "@/lib/server/config";
import { logError, logInfo } from "@/lib/server/log";

// Verificacion inicial del webhook (Meta envia hub.* por GET).
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const expected = getConfig().whatsappVerifyToken;
  if (expected && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === expected) {
    return new Response(q.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

function validSignature(raw: string, header: string | null, secret: string): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", secret).update(raw).digest();
  const got = Buffer.from(header.slice(7), "hex");
  return got.length === expected.length && timingSafeEqual(got, expected);
}

// Receptor de eventos: estados de entrega y mensajes entrantes.
// STUB: solo registra. Pendiente: interpretar "CANCELAR" y cancelar la cita.
export async function POST(request: Request) {
  const raw = await request.text();
  const secret = getConfig().whatsappAppSecret;
  if (secret && !validSignature(raw, request.headers.get("x-hub-signature-256"), secret)) {
    return new Response("Invalid signature", { status: 401 });
  }
  try {
    const payload = JSON.parse(raw);
    for (const entry of payload?.entry ?? []) {
      for (const change of entry?.changes ?? []) {
        for (const s of change?.value?.statuses ?? []) {
          logInfo("whatsapp.status", { id: s.id, status: s.status, error: s.errors?.[0]?.title });
        }
        for (const m of change?.value?.messages ?? []) {
          // No se registra el contenido (datos personales); solo tipo.
          logInfo("whatsapp.incoming", { id: m.id, type: m.type });
        }
      }
    }
  } catch (e) {
    logError("whatsapp.webhook_parse", e);
  }
  // Siempre 200 para que Meta no reintente indefinidamente.
  return new Response("ok", { status: 200 });
}
