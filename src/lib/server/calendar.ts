import { formatInTimeZone } from "date-fns-tz";
import { getConfig } from "./config";
import { logInfo } from "./log";
import { SCHEDULE } from "./schedule-config";
import { REASON_LABELS, type BookingRecord, type Interval } from "./types";

type CalendarApi = import("googleapis").calendar_v3.Calendar;
let client: CalendarApi | null = null;

async function getClient(): Promise<CalendarApi> {
  if (client) return client;
  const cfg = getConfig().calendar!;
  const { google } = await import("googleapis");
  const auth = new google.auth.JWT({
    email: cfg.email,
    key: cfg.privateKey,
    scopes: ["https://www.googleapis.com/auth/calendar"],
  });
  client = google.calendar({ version: "v3", auth });
  return client;
}

/** Intervalos ocupados en el calendario de la doctora. Lanza si Google falla. */
export async function getBusyIntervals({ start, end }: Interval): Promise<Interval[]> {
  const cfg = getConfig().calendar;
  if (!cfg) return [];
  const cal = await getClient();
  const ids = [...new Set([cfg.calendarId, ...cfg.busyCalendarIds])];
  const res = await cal.freebusy.query({
    requestBody: {
      timeMin: start.toISOString(),
      timeMax: end.toISOString(),
      timeZone: SCHEDULE.timezone,
      items: ids.map((id) => ({ id })),
    },
  });
  const out: Interval[] = [];
  for (const id of ids) {
    const c = res.data.calendars?.[id];
    // Un calendario sin acceso/inexistente no devuelve "busy": no debe interpretarse como libre.
    if (!c || c.errors?.length) {
      throw new Error(`freebusy error for calendar ${id}: ${c?.errors?.map((e) => e.reason).join(",") ?? "missing"}`);
    }
    for (const b of c.busy ?? []) if (b.start && b.end) out.push({ start: new Date(b.start), end: new Date(b.end) });
  }
  return out;
}

/** Crea el evento. Devuelve el id (o "mock-event" en modo mock). Lanza si falla. */
export async function createEvent(b: BookingRecord): Promise<string> {
  const cfg = getConfig().calendar;
  if (!cfg) {
    logInfo("calendar.mock_event", { bookingId: b.id, start: b.start.toISOString() });
    return "mock-event";
  }
  const cal = await getClient();
  const tz = SCHEDULE.timezone;
  const description = [
    `Paciente: ${b.name}`,
    `Teléfono: ${b.phone}`,
    b.email ? `Correo: ${b.email}` : null,
    `Motivo: ${REASON_LABELS[b.reason]}`,
    b.notes ? `Notas: ${b.notes}` : null,
    "",
    `Reserva web: ${b.id}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
  const fmt = (d: Date) => formatInTimeZone(d, tz, "yyyy-MM-dd'T'HH:mm:ss");
  const res = await cal.events.insert({
    calendarId: cfg.calendarId,
    requestBody: {
      // id determinista (uuid sin guiones = hex valido) para idempotencia.
      id: b.id.replace(/-/g, ""),
      summary: `Cita: ${b.name} (${REASON_LABELS[b.reason]})`,
      description,
      start: { dateTime: fmt(b.start), timeZone: tz },
      end: { dateTime: fmt(b.end), timeZone: tz },
      reminders: {
        useDefault: false,
        overrides: [
          { method: "popup", minutes: 24 * 60 },
          { method: "popup", minutes: 60 },
        ],
      },
      extendedProperties: { private: { bookingId: b.id } },
    },
  });
  return res.data.id ?? b.id;
}
