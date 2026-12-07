import { privacy } from "@/content/legal";
import { BusyCheckError, getSlotsForDate } from "./availability";
import { createEvent } from "./calendar";
import { getConfig } from "./config";
import { logError, logInfo, maskPhone } from "./log";
import { localDate, toIso } from "./schedule";
import { MAX_ACTIVE_BOOKINGS_PER_PHONE, SCHEDULE, type ScheduleConfig } from "./schedule-config";
import { getStore, SlotTakenError } from "./store";
import { parseBooking } from "./validation";
import { buildWhatsappUrl, notifyDoctor, notifyPatient } from "./whatsapp";

export type ServiceResult = { status: number; body: Record<string, unknown> };

export async function createBooking(
  raw: unknown,
  now = new Date(),
  cfg: ScheduleConfig = SCHEDULE,
): Promise<ServiceResult> {
  if (getConfig().bookingsUnavailable) {
    logError("booking.unavailable", "storage not configured in production");
    return { status: 503, body: { error: "unavailable" } };
  }
  const parsed = parseBooking(raw);
  if (!parsed.ok) return { status: 400, body: { error: "validation", fields: parsed.fields } };
  const { data, phoneE164 } = parsed;

  // Honeypot: un humano nunca llena este campo.
  if (data.website.trim() !== "") {
    logInfo("booking.honeypot");
    return { status: 400, body: { error: "validation", fields: { website: "Solicitud no válida." } } };
  }

  // El horario debe ser uno de los que hoy ofrece /api/availability.
  const startMs = new Date(data.slotStart).getTime();
  let slots;
  try {
    // strict: si Calendar esta configurado y freebusy falla, NO se reserva (evita doble reserva con Doctoralia).
    slots = await getSlotsForDate(localDate(new Date(startMs), cfg.timezone), now, cfg, true);
  } catch (e) {
    if (e instanceof BusyCheckError) return { status: 503, body: { error: "unavailable" } };
    throw e;
  }
  const slot = slots.find((s) => s.start.getTime() === startMs);
  if (!slot) return { status: 409, body: { error: "slot_taken" } };

  const store = getStore();
  const active = await store.countActiveByPhone(phoneE164, now);
  if (active >= MAX_ACTIVE_BOOKINGS_PER_PHONE) return { status: 429, body: { error: "rate_limited" } };

  let booking;
  try {
    booking = await store.create({
      start: slot.start,
      end: slot.end,
      name: data.name,
      phone: phoneE164,
      email: data.email ?? null,
      reason: data.reason,
      notes: data.notes ?? null,
      privacyVersion: privacy.updatedAt,
    });
  } catch (e) {
    if (e instanceof SlotTakenError) return { status: 409, body: { error: "slot_taken" } };
    throw e;
  }
  logInfo("booking.created", { id: booking.id, phone: maskPhone(phoneE164) });

  // Las notificaciones nunca hacen fallar la reserva.
  const [cal, doctor, patient] = await Promise.allSettled([
    createEvent(booking),
    notifyDoctor(booking),
    notifyPatient(booking),
  ]);
  if (cal.status === "rejected") logError("booking.calendar_failed", cal.reason, { id: booking.id });
  if (doctor.status === "rejected") logError("booking.whatsapp_doctor_failed", doctor.reason, { id: booking.id });
  if (patient.status === "rejected") logError("booking.whatsapp_patient_failed", patient.reason, { id: booking.id });

  const calendarAdded = cal.status === "fulfilled";
  // "whatsappNotified": el paciente recibio (acepto la API) su confirmacion.
  const whatsappNotified = patient.status === "fulfilled";

  try {
    await store.markNotifications(booking.id, {
      calendarEventId: cal.status === "fulfilled" ? cal.value : undefined,
      whatsappNotified,
    });
  } catch (e) {
    logError("booking.flags_update_failed", e, { id: booking.id });
  }

  return {
    status: 201,
    body: {
      id: booking.id,
      start: toIso(booking.start, cfg.timezone),
      end: toIso(booking.end, cfg.timezone),
      status: "confirmed",
      calendarAdded,
      whatsappNotified,
      whatsappUrl: buildWhatsappUrl(booking),
    },
  };
}

