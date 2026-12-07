import { addDays } from "date-fns";
import { getBusyIntervals } from "./calendar";
import { getConfig } from "./config";
import { logError } from "./log";
import { dayRange, datesInMonth, generateSlots, localDate, monthRange, slotToDto } from "./schedule";
import { SCHEDULE, type ScheduleConfig } from "./schedule-config";
import { getStore } from "./store";
import type { Interval, Slot } from "./types";

/** Google freebusy no disponible (con Calendar configurado). */
export class BusyCheckError extends Error {
  constructor(cause: unknown) {
    super("freebusy_unavailable", { cause });
  }
}

type BusyProvider = (range: Interval) => Promise<Interval[]>;
let busyOverride: BusyProvider | undefined;
/** Solo para pruebas: sustituye (y da por configurado) el proveedor de Google freebusy. */
export function __setBusyProvider(fn: BusyProvider | undefined) {
  busyOverride = fn;
}

/**
 * Reservas propias + ocupado en Google Calendar (incluye Doctoralia sincronizado).
 * strict=true (POST /api/bookings): si Google falla, lanza BusyCheckError (fail closed).
 * strict=false (GET): se registra y se continua solo con reservas propias.
 */
async function loadBusy(range: Interval, strict: boolean): Promise<Interval[]> {
  const own = await getStore().listActive(range);
  const provider = busyOverride ?? (getConfig().mock.calendar ? null : getBusyIntervals);
  if (!provider) return own;
  try {
    return [...own, ...(await provider(range))];
  } catch (e) {
    logError("availability.freebusy_failed", e, { strict });
    if (strict) throw new BusyCheckError(e);
    return own;
  }
}

export async function getSlotsForDate(date: string, now = new Date(), cfg: ScheduleConfig = SCHEDULE, strict = false) {
  return generateSlots(date, now, cfg, await loadBusy(dayRange(date, cfg.timezone), strict));
}

export async function getAvailability(
  date: string,
  now = new Date(),
  cfg: ScheduleConfig = SCHEDULE,
): Promise<{ date: string; timezone: string; slots: Slot[] }> {
  const slots = await getSlotsForDate(date, now, cfg);
  return { date, timezone: cfg.timezone, slots: slots.map((s) => slotToDto(s, cfg.timezone)) };
}

export async function getMonthDays(month: string, now = new Date(), cfg: ScheduleConfig = SCHEDULE) {
  const dates = datesInMonth(month);
  const today = localDate(now, cfg.timezone);
  const last = localDate(addDays(now, cfg.maxDaysAhead), cfg.timezone);
  if (dates[dates.length - 1] < today || dates[0] > last) {
    return { month, days: dates.map((date) => ({ date, available: false })) };
  }
  const busy = await loadBusy(monthRange(month, cfg.timezone), false);
  return {
    month,
    days: dates.map((date) => ({ date, available: generateSlots(date, now, cfg, busy).length > 0 })),
  };
}
