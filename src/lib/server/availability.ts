import { addDays } from "date-fns";
import { getBusyIntervals } from "./calendar";
import { getConfig } from "./config";
import { logError } from "./log";
import { dayRange, datesInMonth, generateSlots, localDate, monthRange, slotToDto } from "./schedule";
import { SCHEDULE } from "./schedule-config";
import { getStore } from "./store";
import type { Interval, Slot } from "./types";

/** Reservas propias + ocupado en Google Calendar. Si Google falla, se registra y se continua. */
async function loadBusy(range: Interval): Promise<Interval[]> {
  const own = await getStore().listActive(range);
  let google: Interval[] = [];
  if (!getConfig().mock.calendar) {
    try {
      google = await getBusyIntervals(range);
    } catch (e) {
      logError("availability.freebusy_failed", e);
    }
  }
  return [...own, ...google];
}

export async function getSlotsForDate(date: string, now = new Date()) {
  const slots = generateSlots(date, now, SCHEDULE, await loadBusy(dayRange(date, SCHEDULE.timezone)));
  return slots;
}

export async function getAvailability(date: string, now = new Date()): Promise<{ date: string; timezone: string; slots: Slot[] }> {
  const slots = await getSlotsForDate(date, now);
  return { date, timezone: SCHEDULE.timezone, slots: slots.map((s) => slotToDto(s, SCHEDULE.timezone)) };
}

export async function getMonthDays(month: string, now = new Date()) {
  const dates = datesInMonth(month);
  // Evita consultar si el mes completo cae fuera de la ventana de reserva.
  const today = localDate(now, SCHEDULE.timezone);
  const last = localDate(addDays(now, SCHEDULE.maxDaysAhead), SCHEDULE.timezone);
  if (dates[dates.length - 1] < today || dates[0] > last) {
    return { month, days: dates.map((date) => ({ date, available: false })) };
  }
  const busy = await loadBusy(monthRange(month, SCHEDULE.timezone));
  return {
    month,
    days: dates.map((date) => ({ date, available: generateSlots(date, now, SCHEDULE, busy).length > 0 })),
  };
}
