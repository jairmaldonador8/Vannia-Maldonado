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
  weekly: {
    0: [],
    1: [["10:00", "14:00"], ["16:00", "19:00"]],
    2: [["10:00", "14:00"], ["16:00", "19:00"]],
    3: [["10:00", "14:00"], ["16:00", "19:00"]],
    4: [["10:00", "14:00"], ["16:00", "19:00"]],
    5: [["10:00", "14:00"], ["16:00", "19:00"]],
    6: [["10:00", "13:00"]],
  },
  blockedDates: [],
};

/** Maximo de citas futuras confirmadas por telefono. */
export const MAX_ACTIVE_BOOKINGS_PER_PHONE = 3;
