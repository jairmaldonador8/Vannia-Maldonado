import test from "node:test";
import assert from "node:assert/strict";
import { normalizePhone } from "../phone";
import { generateSlots, toIso } from "../schedule";
import type { ScheduleConfig } from "../schedule-config";
import { parseBooking } from "../validation";
import { __resetRateLimit, rateLimit } from "../ratelimit";

// Fixture fija: independiente del horario real de produccion (schedule-config.ts).
const SCHEDULE: ScheduleConfig = {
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
const TZ = SCHEDULE.timezone;
// Domingo 2026-12-06 12:00 hora Merida
const NOW = new Date("2026-12-06T18:00:00Z");

test("phone normalization", () => {
  assert.equal(normalizePhone("999 991 5653"), "+529999915653");
  assert.equal(normalizePhone("(999) 991-5653"), "+529999915653");
  assert.equal(normalizePhone("+52 999 991 5653"), "+529999915653");
  assert.equal(normalizePhone("5219999915653"), "+529999915653");
  assert.equal(normalizePhone("+5219999915653"), "+529999915653");
  assert.equal(normalizePhone("529999915653"), "+529999915653");
  assert.equal(normalizePhone("+14155552671"), "+14155552671");
  assert.equal(normalizePhone("12345"), null);
  assert.equal(normalizePhone("abc"), null);
  assert.equal(normalizePhone("99999156531"), null);
  assert.equal(normalizePhone("+0123456789"), null);
});

test("slots respect hours, step and tz offset", () => {
  const s = generateSlots("2026-12-08", NOW, SCHEDULE); // martes
  const starts = s.map((x) => toIso(x.start, TZ));
  assert.deepEqual(starts, [
    "2026-12-08T10:00:00-06:00", "2026-12-08T11:00:00-06:00", "2026-12-08T12:00:00-06:00", "2026-12-08T13:00:00-06:00",
    "2026-12-08T16:00:00-06:00", "2026-12-08T17:00:00-06:00", "2026-12-08T18:00:00-06:00",
  ]);
  assert.equal(toIso(s[0].end, TZ), "2026-12-08T10:45:00-06:00");
});

test("closed day, saturday hours, blocked date, past, beyond max", () => {
  assert.equal(generateSlots("2026-12-13", NOW, SCHEDULE).length, 0); // domingo
  assert.equal(generateSlots("2026-12-12", NOW, SCHEDULE).length, 3); // sabado 10-13
  assert.equal(generateSlots("2026-12-08", NOW, { ...SCHEDULE, blockedDates: ["2026-12-08"] }).length, 0);
  assert.equal(generateSlots("2026-12-05", NOW, SCHEDULE).length, 0);
  assert.equal(generateSlots("2027-03-01", NOW, SCHEDULE).length, 0);
});

test("min notice hours", () => {
  // lunes 7 dic 2026 08:00 local; aviso 12h -> primer slot >= 20:00 => ninguno ese dia
  const now = new Date("2026-12-07T14:00:00Z");
  assert.equal(generateSlots("2026-12-07", now, SCHEDULE).length, 0);
  // martes 10:00 = 26h despues, ok. Con now = lun 22:00 local (aviso 12h => 10:00 martes exacto) debe incluirse
  const now2 = new Date("2026-12-08T04:00:00Z"); // lun 22:00 local
  const s = generateSlots("2026-12-08", now2, SCHEDULE).map((x) => toIso(x.start, TZ));
  assert.equal(s[0], "2026-12-08T10:00:00-06:00");
  const now3 = new Date("2026-12-08T04:00:01Z");
  assert.equal(toIso(generateSlots("2026-12-08", now3, SCHEDULE)[0].start, TZ), "2026-12-08T11:00:00-06:00");
});

test("excludes booked and honors buffer", () => {
  const busy = [{ start: new Date("2026-12-08T17:00:00Z"), end: new Date("2026-12-08T17:45:00Z") }]; // 11:00-11:45 local
  const starts = generateSlots("2026-12-08", NOW, SCHEDULE, busy).map((x) => toIso(x.start, TZ).slice(11, 16));
  assert.deepEqual(starts, ["10:00", "12:00", "13:00", "16:00", "17:00", "18:00"].filter((h) => h !== "11:00"));
  // un evento externo largo 12:30-13:10 bloquea 12:00 (buffer) y 13:00
  const busy2 = [{ start: new Date("2026-12-08T18:30:00Z"), end: new Date("2026-12-08T19:10:00Z") }];
  const s2 = generateSlots("2026-12-08", NOW, SCHEDULE, busy2).map((x) => toIso(x.start, TZ).slice(11, 16));
  assert.deepEqual(s2, ["10:00", "11:00", "16:00", "17:00", "18:00"]);
});

const valid = {
  name: "Ana Pérez", phone: "999 123 4567", email: "", reason: "valoracion", notes: "",
  slotStart: "2026-12-08T10:00:00-06:00", consent: true, website: "",
};

test("validation", () => {
  const ok = parseBooking(valid);
  assert.ok(ok.ok && ok.phoneE164 === "+529991234567" && ok.data.email === undefined);
  const bad = parseBooking({ ...valid, name: "A", phone: "123", reason: "x", consent: false, slotStart: "nope", email: "zz" });
  assert.ok(!bad.ok);
  if (!bad.ok) assert.deepEqual(Object.keys(bad.fields).sort(), ["consent", "email", "name", "phone", "reason", "slotStart"]);
  assert.ok(!parseBooking({ ...valid, consent: undefined }).ok);
  assert.ok(!parseBooking({ ...valid, notes: "x".repeat(501) }).ok);
  assert.ok(!parseBooking(null).ok);
});

test("rate limit", () => {
  __resetRateLimit();
  for (let i = 0; i < 5; i++) assert.ok(rateLimit("k", 5, 1000, 1000 + i));
  assert.ok(!rateLimit("k", 5, 1000, 1010));
  assert.ok(rateLimit("k", 5, 1000, 2500));
});
