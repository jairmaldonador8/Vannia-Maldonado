// Mock mode end-to-end: invoca los handlers reales sin variables de entorno.
import test from "node:test";
import assert from "node:assert/strict";
import { GET as days } from "../../../app/api/availability/days/route";
import { GET as avail } from "../../../app/api/availability/route";
import { POST as book } from "../../../app/api/bookings/route";
import { GET as whGet } from "../../../app/api/whatsapp/webhook/route";
import { __resetRateLimit } from "../ratelimit";
import { formatInTimeZone } from "date-fns-tz";
import { addDays } from "date-fns";

const mk = (url: string, body?: unknown) =>
  new Request(`http://x${url}`, body === undefined ? undefined : { method: "POST", body: JSON.stringify(body), headers: { "x-forwarded-for": "1.1.1.1" } });

test("mock mode contract", async () => {
  __resetRateLimit();
  const month = formatInTimeZone(addDays(new Date(), 20), "America/Merida", "yyyy-MM");
  const d = await (await days(mk(`/api/availability/days?month=${month}`))).json();
  console.log("DAYS", JSON.stringify(d).slice(0, 160));
  const first = d.days.find((x: { available: boolean }) => x.available);
  assert.ok(first);

  const a = await (await avail(mk(`/api/availability?date=${first.date}`))).json();
  console.log("AVAIL", JSON.stringify(a).slice(0, 200));
  assert.equal(a.timezone, "America/Merida");
  const slot = a.slots[0];

  const payload = { name: "Ana Pérez", phone: "9991234567", reason: "valoracion", slotStart: slot.start, consent: true, website: "" };
  const r1 = await book(mk("/api/bookings", payload));
  const b1 = await r1.json();
  console.log("BOOK", r1.status, JSON.stringify(b1));
  assert.equal(r1.status, 201);
  assert.deepEqual(Object.keys(b1).sort(), ["calendarAdded", "end", "id", "start", "status", "whatsappNotified", "whatsappUrl"]);
  assert.equal(b1.start, slot.start);

  const r2 = await book(mk("/api/bookings", { ...payload, name: "Otro Paciente", phone: "9997654321" }));
  console.log("DOUBLE", r2.status, JSON.stringify(await r2.json()));
  assert.equal(r2.status, 409);

  const a2 = await (await avail(mk(`/api/availability?date=${first.date}`))).json();
  assert.equal(a2.slots.length, a.slots.length - 1);

  const r3 = await book(mk("/api/bookings", { ...payload, phone: "1", consent: false }));
  const b3 = await r3.json();
  console.log("VALID", r3.status, JSON.stringify(b3));
  assert.equal(r3.status, 400);

  const r4 = await book(mk("/api/bookings", { ...payload, website: "http://spam" }));
  assert.equal(r4.status, 400);

  const rm = await days(mk("/api/availability/days?month=bad"));
  assert.equal(rm.status, 400);

  assert.equal((await whGet(mk("/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=x&hub.challenge=1"))).status, 403);

  // rate limit POST (5/10min por IP): ya van 4; el 5 pasa, el 6 es 429
  await book(mk("/api/bookings", payload));
  const r6 = await book(mk("/api/bookings", payload));
  assert.equal(r6.status, 429);
});
