import { z } from "zod";

// Variables vacias se tratan como ausentes.
const opt = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.string().trim().optional(),
);

const envSchema = z.object({
  SUPABASE_URL: opt,
  SUPABASE_SERVICE_ROLE_KEY: opt,
  GOOGLE_SERVICE_ACCOUNT_EMAIL: opt,
  GOOGLE_PRIVATE_KEY: opt,
  GOOGLE_CALENDAR_ID: opt,
  GOOGLE_CALENDAR_BUSY_IDS: opt,
  WHATSAPP_TOKEN: opt,
  WHATSAPP_PHONE_NUMBER_ID: opt,
  WHATSAPP_API_VERSION: opt,
  WHATSAPP_TEMPLATE_LANG: opt,
  WHATSAPP_VERIFY_TOKEN: opt,
  WHATSAPP_APP_SECRET: opt,
  DOCTOR_WHATSAPP: opt,
  BOOKING_FORCE_MOCK: opt,
  MOCK_MODE_ALLOWED: opt,
  VERCEL_ENV: opt,
  NODE_ENV: opt,
});

export type ServerConfig = {
  supabase: { url: string; serviceRoleKey: string } | null;
  calendar: { email: string; privateKey: string; calendarId: string; busyCalendarIds: string[] } | null;
  whatsapp: {
    token: string;
    phoneNumberId: string;
    apiVersion: string;
    templateLang: string;
  } | null;
  whatsappVerifyToken: string | null;
  whatsappAppSecret: string | null;
  /** Solo digitos, con codigo de pais. */
  doctorWhatsapp: string;
  mock: { storage: boolean; calendar: boolean; whatsapp: boolean };
  /** Produccion sin Supabase: no se aceptan reservas (503) para no perderlas en memoria. */
  bookingsUnavailable: boolean;
};

let cached: ServerConfig | null = null;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const e = envSchema.parse(env);
  const force = e.BOOKING_FORCE_MOCK === "true";

  const supabase =
    !force && e.SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY
      ? { url: e.SUPABASE_URL, serviceRoleKey: e.SUPABASE_SERVICE_ROLE_KEY }
      : null;

  const calendar =
    !force && e.GOOGLE_SERVICE_ACCOUNT_EMAIL && e.GOOGLE_PRIVATE_KEY && e.GOOGLE_CALENDAR_ID
      ? {
          email: e.GOOGLE_SERVICE_ACCOUNT_EMAIL,
          privateKey: e.GOOGLE_PRIVATE_KEY.replace(/^"|"$/g, "").replace(/\\n/g, "\n"),
          calendarId: e.GOOGLE_CALENDAR_ID,
          busyCalendarIds: (e.GOOGLE_CALENDAR_BUSY_IDS ?? "")
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
        }
      : null;

  const whatsapp =
    !force && e.WHATSAPP_TOKEN && e.WHATSAPP_PHONE_NUMBER_ID
      ? {
          token: e.WHATSAPP_TOKEN,
          phoneNumberId: e.WHATSAPP_PHONE_NUMBER_ID,
          apiVersion: e.WHATSAPP_API_VERSION ?? "v21.0",
          templateLang: e.WHATSAPP_TEMPLATE_LANG ?? "es_MX",
        }
      : null;

  const doctorWhatsapp = (e.DOCTOR_WHATSAPP ?? "529999915653").replace(/\D/g, "");

  // Produccion: en Vercel manda VERCEL_ENV (preview y development conservan el mock);
  // fuera de Vercel, NODE_ENV=production salvo MOCK_MODE_ALLOWED=true.
  const strict = e.VERCEL_ENV
    ? e.VERCEL_ENV === "production"
    : e.NODE_ENV === "production" && e.MOCK_MODE_ALLOWED !== "true";

  return {
    supabase,
    calendar,
    whatsapp,
    whatsappVerifyToken: e.WHATSAPP_VERIFY_TOKEN ?? null,
    whatsappAppSecret: e.WHATSAPP_APP_SECRET ?? null,
    doctorWhatsapp,
    mock: { storage: !supabase, calendar: !calendar, whatsapp: !whatsapp },
    bookingsUnavailable: strict && !supabase,
  };
}

export function getConfig(): ServerConfig {
  if (!cached) {
    cached = loadConfig();
    if (cached.bookingsUnavailable) {
      console.error("[booking] SUPABASE_* no configurado en produccion: POST /api/bookings responde 503.");
    }
  }
  return cached;
}

/** Solo para pruebas. */
export function __resetConfig() {
  cached = null;
}
