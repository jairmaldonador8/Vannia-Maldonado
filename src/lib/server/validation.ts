import { z } from "zod";
import { normalizePhone } from "./phone";
import type { BookingReason } from "./types";

const REASONS = ["rinoplastia", "septoplastia", "valoracion", "otro"] as const satisfies readonly BookingReason[];

const emptyToUndef = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

export const bookingSchema = z.object({
  name: z
    .string({ error: "Escribe tu nombre." })
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(80, "El nombre es demasiado largo (máx. 80)."),
  phone: z
    .string({ error: "Escribe tu teléfono." })
    .trim()
    .max(32, "Teléfono no válido.")
    .refine((p) => normalizePhone(p) !== null, "Ingresa un teléfono de 10 dígitos o en formato internacional."),
  email: z.preprocess(emptyToUndef, z.email("Correo no válido.").max(120, "Correo demasiado largo.").optional()),
  reason: z.enum(REASONS, { error: "Selecciona un motivo de consulta." }),
  notes: z.preprocess(emptyToUndef, z.string().trim().max(500, "Máximo 500 caracteres.").optional()),
  slotStart: z
    .string({ error: "Selecciona un horario." })
    .refine((s) => !Number.isNaN(new Date(s).getTime()), "Horario no válido."),
  consent: z.literal(true, { error: "Debes aceptar el aviso de privacidad." }),
  website: z.string().max(500).optional().default(""),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export type ParseResult =
  | { ok: true; data: BookingInput; phoneE164: string }
  | { ok: false; fields: Record<string, string> };

export function parseBooking(body: unknown): ParseResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, fields: { body: "Solicitud no válida." } };
  }
  const r = bookingSchema.safeParse(body);
  if (!r.success) {
    const fields: Record<string, string> = {};
    for (const issue of r.error.issues) {
      const key = String(issue.path[0] ?? "body");
      if (!(key in fields)) fields[key] = issue.message;
    }
    return { ok: false, fields };
  }
  return { ok: true, data: r.data, phoneE164: normalizePhone(r.data.phone)! };
}

export const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Formato esperado: YYYY-MM.");
export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato esperado: YYYY-MM-DD.")
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s);
  }, "Fecha no válida.");
