import { formatInTimeZone } from "date-fns-tz";
import { es } from "date-fns/locale";
import { getConfig } from "./config";
import { logInfo, maskPhone } from "./log";
import { toWhatsappId } from "./phone";
import { SCHEDULE } from "./schedule-config";
import { REASON_LABELS, type BookingRecord } from "./types";

/**
 * Plantillas a registrar en Meta (categoria UTILITY, idioma es_MX).
 * El texto debe coincidir EXACTO con docs/SETUP-INTEGRACIONES.md.
 */
export const TEMPLATES = {
  doctor: {
    name: "nueva_cita_doctora",
    body:
      "Nueva cita agendada desde el sitio web.\n\nPaciente: {{1}}\nFecha y hora: {{2}}\nMotivo: {{3}}\nTeléfono: {{4}}\nNotas: {{5}}",
    variables: ["nombre del paciente", "fecha y hora", "motivo", "teléfono", "notas"],
  },
  patient: {
    name: "confirmacion_cita",
    body:
      "Hola {{1}}, tu cita con la Dra. Vannia Maldonado quedó confirmada para el {{2}} a las {{3}}.\n\nMotivo: {{4}}\n\nSi necesitas cambiar o cancelar tu cita, responde a este mensaje.",
    variables: ["nombre del paciente", "fecha", "hora", "motivo"],
  },
} as const;

/** Meta rechaza saltos de linea, tabuladores y 4+ espacios en parametros. */
export function sanitizeParam(v: string | null | undefined): string {
  const s = (v ?? "").replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, 200);
  return s || "-";
}

export function formatDate(d: Date): string {
  return formatInTimeZone(d, SCHEDULE.timezone, "EEEE d 'de' MMMM 'de' yyyy", { locale: es });
}
export function formatTime(d: Date): string {
  return formatInTimeZone(d, SCHEDULE.timezone, "HH:mm");
}

async function sendTemplate(to: string, template: string, params: string[]): Promise<void> {
  const cfg = getConfig().whatsapp;
  if (!cfg) {
    logInfo("whatsapp.mock_send", { to: maskPhone(to), template, params });
    return;
  }
  const res = await fetch(`https://graph.facebook.com/${cfg.apiVersion}/${cfg.phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: template,
        language: { code: cfg.templateLang },
        components: [{ type: "body", parameters: params.map((text) => ({ type: "text", text })) }],
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: { message?: string; code?: number } } | null;
    throw new Error(`WhatsApp ${template} -> ${res.status} code=${body?.error?.code} ${body?.error?.message ?? ""}`);
  }
}

export async function notifyDoctor(b: BookingRecord): Promise<void> {
  await sendTemplate(getConfig().doctorWhatsapp, TEMPLATES.doctor.name, [
    sanitizeParam(b.name),
    sanitizeParam(`${formatDate(b.start)}, ${formatTime(b.start)}`),
    sanitizeParam(REASON_LABELS[b.reason]),
    sanitizeParam(b.phone),
    sanitizeParam(b.notes),
  ]);
}

export async function notifyPatient(b: BookingRecord): Promise<void> {
  await sendTemplate(toWhatsappId(b.phone), TEMPLATES.patient.name, [
    sanitizeParam(b.name),
    sanitizeParam(formatDate(b.start)),
    sanitizeParam(formatTime(b.start)),
    sanitizeParam(REASON_LABELS[b.reason]),
  ]);
}

/** Enlace wa.me de respaldo hacia la doctora. */
export function buildWhatsappUrl(b: Pick<BookingRecord, "name" | "start">): string {
  const text = `Hola Dra. Vannia, agendé una cita para el ${formatDate(b.start)} a las ${formatTime(b.start)} a nombre de ${sanitizeParam(b.name)}.`;
  return `https://wa.me/${getConfig().doctorWhatsapp}?text=${encodeURIComponent(text)}`;
}
