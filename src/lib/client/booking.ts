import { z } from "zod";
import { addMonths, format, parse } from "date-fns";
import { es } from "date-fns/locale";
import { formatInTimeZone } from "date-fns-tz";
import type { BookingReason } from "@/content";

export const TIMEZONE = "America/Merida";
export const NOTES_MAX = 500;
/** Non-breaking space: keeps a number and its unit on the same line. */
export const NBSP = " ";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

/* ── Dates (calendar days are "YYYY-MM-DD" strings in America/Merida) ── */

export const todayInMerida = (): string => formatInTimeZone(new Date(), TIMEZONE, "yyyy-MM-dd");
export const parseDay = (day: string): Date => parse(day, "yyyy-MM-dd", new Date());
export const toDayKey = (date: Date): string => format(date, "yyyy-MM-dd");
export const toMonthKey = (date: Date): string => format(date, "yyyy-MM");
export const shiftMonth = (month: string, delta: number): string => toMonthKey(addMonths(parseDay(`${month}-01`), delta));
export const formatDay = (day: string): string => format(parseDay(day), "EEEE d 'de' MMMM 'de' yyyy", { locale: es });
export const formatMonth = (month: string): string => format(parseDay(`${month}-01`), "LLLL 'de' yyyy", { locale: es });
export const formatSlotTime = (iso: string): string => formatInTimeZone(iso, TIMEZONE, "HH:mm");
export const formatSlotDay = (iso: string): string =>
  formatInTimeZone(iso, TIMEZONE, "EEEE d 'de' MMMM 'de' yyyy", { locale: es });

/* ── Response schemas ── */

export const daysSchema = z.object({
  days: z.array(z.object({ date: z.string(), available: z.boolean() })),
});

export const slotsSchema = z.object({
  slots: z.array(z.object({ start: z.string(), end: z.string() })),
});

// Only id/start/end are required: once the server answers 201 the booking
// exists, so optional extras must never turn a success into an error.
const confirmationSchema = z.object({
  id: z.string(),
  start: z.string(),
  end: z.string(),
  whatsappNotified: z.boolean().optional().catch(undefined),
  whatsappUrl: z.string().startsWith("https://wa.me/").optional().catch(undefined),
});
export type Confirmation = z.infer<typeof confirmationSchema>;

export const daysPath = (month: string) => `/api/availability/days?month=${encodeURIComponent(month)}`;
export const slotsPath = (day: string) => `/api/availability?date=${encodeURIComponent(day)}`;

/* ── Transport ── */

export type Failure =
  | { kind: "validation"; fields: Record<string, string> }
  | { kind: "slot_taken" }
  | { kind: "rate_limited" }
  | { kind: "unavailable" }
  | { kind: "network" }
  | { kind: "server" };
export type Result<T> = { ok: true; data: T } | ({ ok: false } & Failure);

const fieldsSchema = z.object({ fields: z.record(z.string(), z.string()) });

/** Never throws: network errors, non-JSON bodies and 5xx all become a Failure. */
/** `fallback` is used when a 2xx body cannot be parsed: the action already succeeded server-side. */
export async function request<T>(path: string, schema: z.ZodType<T>, init?: RequestInit, fallback?: () => T): Promise<Result<T>> {
  let res: Response;
  try {
    res = await fetch(API_BASE + path, init);
  } catch {
    return { ok: false, kind: "network" };
  }
  const body: unknown = await res.json().catch(() => null);

  if (res.ok) {
    const parsed = schema.safeParse(body);
    if (parsed.success) return { ok: true, data: parsed.data };
    return fallback ? { ok: true, data: fallback() } : { ok: false, kind: "server" };
  }
  if (res.status === 400) {
    const parsed = fieldsSchema.safeParse(body);
    return { ok: false, kind: "validation", fields: parsed.success ? parsed.data.fields : {} };
  }
  if (res.status === 409) return { ok: false, kind: "slot_taken" };
  if (res.status === 429) return { ok: false, kind: "rate_limited" };
  if (res.status === 503) return { ok: false, kind: "unavailable" };
  return { ok: false, kind: "server" };
}

export function failureMessage(kind: Failure["kind"]): string {
  switch (kind) {
    case "network":
      return "No pudimos conectarnos. Revisa tu conexión e inténtalo de nuevo.";
    case "rate_limited":
      return "Demasiados intentos, intenta en unos minutos.";
    case "unavailable":
      return "La agenda en línea no está disponible por ahora. Puedes agendar por WhatsApp y te atendemos enseguida.";
    case "slot_taken":
      return "Ese horario acaba de ocuparse. Elige otro, por favor.";
    case "validation":
      return "Revisa los datos marcados e inténtalo de nuevo.";
    case "server":
      return "Algo salió mal de nuestro lado. Inténtalo de nuevo en un momento.";
  }
}

/* ── Details form: validation mirrors docs/BOOKING-API.md ── */

export type DetailsValues = {
  name: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
  website: string; // honeypot, must stay empty
};
export type DetailsField = Exclude<keyof DetailsValues, "website">;
export type DetailsErrors = Partial<Record<DetailsField, string>>;

export const EMPTY_DETAILS: DetailsValues = { name: "", phone: "", email: "", notes: "", consent: false, website: "" };
export const DETAILS_FIELDS: DetailsField[] = ["name", "phone", "email", "notes", "consent"];

/** 10 MX digits (optionally 52/521 prefixed) or E.164 for other countries. */
function isValidPhone(input: string): boolean {
  const raw = input.trim();
  const digits = raw.replace(/\D/g, "");
  if (!digits || !/^[\d\s()+.-]+$/.test(raw)) return false;
  if (!raw.startsWith("+")) {
    return digits.length === 10 || (digits.length === 12 && digits.startsWith("52")) || (digits.length === 13 && digits.startsWith("521"));
  }
  if (digits.startsWith("52")) {
    const national = digits.slice(2);
    return national.length === 10 || (national.length === 11 && national.startsWith("1"));
  }
  return /^[1-9]\d{7,14}$/.test(digits);
}

const emailSchema = z.email();

const detailsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre (mínimo 2 caracteres).")
    .max(80, "El nombre es demasiado largo (máximo 80 caracteres)."),
  phone: z
    .string()
    .trim()
    .refine(isValidPhone, "Ingresa 10 dígitos o un número internacional, por ejemplo +52 999 123 4567."),
  email: z
    .string()
    .trim()
    .max(120, "El correo es demasiado largo.")
    .refine((v) => v === "" || emailSchema.safeParse(v).success, "Escribe un correo válido, por ejemplo nombre@correo.com."),
  notes: z.string().trim().max(NOTES_MAX, `Máximo ${NOTES_MAX} caracteres.`),
  consent: z.literal(true, { error: "Debes aceptar el Aviso de Privacidad para continuar." }),
});

export function validateDetails(values: DetailsValues): DetailsErrors {
  const result = detailsSchema.safeParse(values);
  const errors: DetailsErrors = {};
  if (result.success) return errors;
  for (const issue of result.error.issues) {
    const key = issue.path[0] as DetailsField;
    if (!(key in errors)) errors[key] = issue.message;
  }
  return errors;
}

// Matches the 45-minute appointment length; only used if a 2xx body is unreadable.
const FALLBACK_SLOT_MS = 45 * 60_000;

export function postBooking(reason: BookingReason, slotStart: string, values: DetailsValues): Promise<Result<Confirmation>> {
  const email = values.email.trim();
  const notes = values.notes.trim();
  return request("/api/bookings", confirmationSchema, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: values.name.trim(),
      phone: values.phone.trim(),
      ...(email && { email }),
      reason,
      ...(notes && { notes }),
      slotStart,
      consent: values.consent,
      website: values.website,
    }),
  }, () => ({ id: `local-${slotStart}`, start: slotStart, end: new Date(Date.parse(slotStart) + FALLBACK_SLOT_MS).toISOString() }));
}
