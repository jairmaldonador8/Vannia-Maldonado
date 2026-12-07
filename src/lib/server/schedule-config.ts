// Unico lugar para ajustar horarios y reglas de agenda.
// Horas en hora local de la clinica (SCHEDULE.timezone), formato "HH:MM".

export type TimeWindow = readonly [start: string, end: string];

export type ScheduleConfig = {
  timezone: string;
  /** Duracion de la consulta (minutos). */
  slotMinutes: number;
  /** Descanso entre citas (minutos). El inicio de citas avanza slotMinutes + bufferMinutes. */
  bufferMinutes: number;
  /** Horas minimas de anticipacion para agendar. */
  minNoticeHours: number;
  /** Dias maximos hacia adelante. */
  maxDaysAhead: number;
  /** Horario por dia de la semana: 0 = domingo ... 6 = sabado. */
  weekly: Record<number, readonly TimeWindow[]>;
  /** Fechas bloqueadas "YYYY-MM-DD" (vacaciones, congresos, festivos). */
  blockedDates: readonly string[];
};

export const SCHEDULE: ScheduleConfig = {
  timezone: "America/Merida",
  slotMinutes: 45,
  bufferMinutes: 15,
  minNoticeHours: 12,
  maxDaysAhead: 60,
  // PROVISIONAL segun su agenda de Doctoralia (2026-12-06): tardes L/M/J, mananas Mi/V, sabados a mediodia.
  // TODO(confirmar con la doctora): horas exactas y dias de Valladolid.
  weekly: {
    0: [],
    1: [["16:00", "20:00"]],
    2: [["16:00", "20:00"]],
    3: [["09:00", "13:00"]],
    4: [["16:00", "20:00"]],
    5: [["09:00", "13:00"]],
    6: [["11:00", "14:00"]],
  },
  blockedDates: [],
};

/** Maximo de citas futuras confirmadas por telefono. */
export const MAX_ACTIVE_BOOKINGS_PER_PHONE = 3;
