import { addDays } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import type { ScheduleConfig } from "./schedule-config";
import type { Interval, Slot } from "./types";

const ISO_OFFSET = "yyyy-MM-dd'T'HH:mm:ssXXX";

export function toIso(d: Date, tz: string): string {
  return formatInTimeZone(d, tz, ISO_OFFSET);
}

export function localDate(d: Date, tz: string): string {
  return formatInTimeZone(d, tz, "yyyy-MM-dd");
}

function weekday(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

function atLocal(date: string, hhmm: string, tz: string): Date {
  return fromZonedTime(`${date}T${hhmm}:00`, tz);
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fmt(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

/** Slots (como instantes) de un dia local, aplicando solo reglas (sin reservas). */
export function generateSlots(
  date: string,
  now: Date,
  cfg: ScheduleConfig,
  busy: readonly Interval[] = [],
): { start: Date; end: Date }[] {
  if (cfg.blockedDates.includes(date)) return [];

  const today = localDate(now, cfg.timezone);
  const lastDay = localDate(addDays(now, cfg.maxDaysAhead), cfg.timezone);
  if (date < today || date > lastDay) return [];

  const earliest = now.getTime() + cfg.minNoticeHours * 3600_000;
  const stepMin = cfg.slotMinutes + cfg.bufferMinutes;
  const bufMs = cfg.bufferMinutes * 60_000;
  const out: { start: Date; end: Date }[] = [];

  for (const [ws, we] of cfg.weekly[weekday(date)] ?? []) {
    const endMin = toMinutes(we);
    for (let t = toMinutes(ws); t + cfg.slotMinutes <= endMin; t += stepMin) {
      const start = atLocal(date, fmt(t), cfg.timezone);
      const end = new Date(start.getTime() + cfg.slotMinutes * 60_000);
      if (start.getTime() < earliest) continue;
      // El descanso se respeta alrededor de cualquier ocupado.
      const clash = busy.some(
        (b) => start.getTime() < b.end.getTime() + bufMs && end.getTime() + bufMs > b.start.getTime(),
      );
      if (clash) continue;
      out.push({ start, end });
    }
  }
  return out;
}

export function slotToDto(s: { start: Date; end: Date }, tz: string): Slot {
  return { start: toIso(s.start, tz), end: toIso(s.end, tz) };
}

/** Todas las fechas "YYYY-MM-DD" de un mes "YYYY-MM". */
export function datesInMonth(month: string): string[] {
  const [y, m] = month.split("-").map(Number);
  const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
}

/** Rango UTC [inicio, fin) que cubre un mes local. */
export function monthRange(month: string, tz: string): Interval {
  const dates = datesInMonth(month);
  const start = atLocal(dates[0], "00:00", tz);
  const end = new Date(atLocal(dates[dates.length - 1], "00:00", tz).getTime() + 24 * 3600_000);
  return { start, end };
}

export function dayRange(date: string, tz: string): Interval {
  const start = atLocal(date, "00:00", tz);
  return { start, end: new Date(start.getTime() + 24 * 3600_000) };
}
