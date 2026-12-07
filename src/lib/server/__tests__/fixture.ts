import type { ScheduleConfig } from "../schedule-config";

// Horario fijo para pruebas: martes 2026-12-08 tiene 7 slots (10-14, 16-19).
export const FIXTURE: ScheduleConfig = {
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
