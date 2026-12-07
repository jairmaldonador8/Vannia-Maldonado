import test from "node:test";
import assert from "node:assert/strict";
import { __setBusyProvider, getAvailability, getMonthDays } from "../availability";
import { createBooking } from "../bookings";
import { __resetConfig, loadConfig } from "../config";
import { __MemoryStore, __setStore } from "../store";
import { FIXTURE } from "./fixture";

const NOW = new Date("2026-12-06T18:00:00Z");
const body = {
  name: "Ana Pérez", phone: "9991234567", reason: "valoracion",
  slotStart: "2026-12-08T10:00:00-06:00", consent: true, website: "",
};

function setup() {
  __resetConfig();
  __setStore(new __MemoryStore());
}
function teardown() {
  __setBusyProvider(undefined);
  __setStore(undefined);
}

test("freebusy failure: POST fails closed (503), nothing stored", async () => {
  setup();
  __setBusyProvider(async () => {
    throw new Error("google down");
  });
  try {
    const r = await createBooking(body, NOW, FIXTURE);
    assert.equal(r.status, 503);
    assert.deepEqual(r.body, { error: "unavailable" });
    assert.equal(await (await import("../store")).getStore().countActiveByPhone("+529991234567", NOW), 0);
  } finally {
    teardown();
  }
});

test("freebusy failure: GET availability still shows slots (fail open, logged)", async () => {
  setup();
  __setBusyProvider(async () => {
    throw new Error("google down");
  });
  try {
    assert.equal((await getAvailability("2026-12-08", NOW, FIXTURE)).slots.length, 7);
    const m = await getMonthDays("2026-12", NOW, FIXTURE);
    assert.ok(m.days.find((d) => d.date === "2026-12-08")?.available);
  } finally {
    teardown();
  }
});

test("freebusy ok: busy (e.g. Doctoralia sync) blocks slot and POST returns 409", async () => {
  setup();
  __setBusyProvider(async () => [{ start: new Date("2026-12-08T16:00:00Z"), end: new Date("2026-12-08T16:45:00Z") }]); // 10:00 local
  try {
    const a = await getAvailability("2026-12-08", NOW, FIXTURE);
    assert.equal(a.slots.length, 6);
    assert.equal((await createBooking(body, NOW, FIXTURE)).status, 409);
    const ok = await createBooking({ ...body, slotStart: "2026-12-08T11:00:00-06:00" }, NOW, FIXTURE);
    assert.equal(ok.status, 201);
  } finally {
    teardown();
  }
});

test("GOOGLE_CALENDAR_BUSY_IDS parsing", () => {
  const base = { GOOGLE_SERVICE_ACCOUNT_EMAIL: "a@b", GOOGLE_PRIVATE_KEY: "k", GOOGLE_CALENDAR_ID: "main@x" };
  assert.deepEqual(loadConfig({ ...base, GOOGLE_CALENDAR_BUSY_IDS: " d1@x , d2@y,," } as unknown as NodeJS.ProcessEnv).calendar?.busyCalendarIds, ["d1@x", "d2@y"]);
  assert.deepEqual(loadConfig(base as unknown as NodeJS.ProcessEnv).calendar?.busyCalendarIds, []);
});
