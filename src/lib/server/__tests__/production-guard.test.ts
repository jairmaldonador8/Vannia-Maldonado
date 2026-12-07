import test from "node:test";
import assert from "node:assert/strict";
import { __resetConfig, loadConfig } from "../config";
import { createBooking } from "../bookings";
import { getAvailability } from "../availability";
import { __setStore } from "../store";
import { FIXTURE } from "./fixture";

const flag = (env: Record<string, string>) => loadConfig(env as NodeJS.ProcessEnv).bookingsUnavailable;

test("bookingsUnavailable matrix", () => {
  assert.equal(flag({ VERCEL_ENV: "production" }), true);
  assert.equal(flag({ VERCEL_ENV: "production", MOCK_MODE_ALLOWED: "true" }), true);
  assert.equal(flag({ VERCEL_ENV: "preview", NODE_ENV: "production" }), false);
  assert.equal(flag({ VERCEL_ENV: "development" }), false);
  assert.equal(flag({ NODE_ENV: "production" }), true);
  assert.equal(flag({ NODE_ENV: "production", MOCK_MODE_ALLOWED: "true" }), false);
  assert.equal(flag({ NODE_ENV: "development" }), false);
  assert.equal(flag({}), false);
  assert.equal(flag({ VERCEL_ENV: "production", SUPABASE_URL: "https://x.supabase.co", SUPABASE_SERVICE_ROLE_KEY: "k" }), false);
});

test("production without Supabase: 503 on booking, availability still works", async () => {
  const prev = { ...process.env };
  process.env.VERCEL_ENV = "production";
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  __resetConfig();
  __setStore(undefined);
  try {
    const r = await createBooking({}, new Date(), FIXTURE);
    assert.equal(r.status, 503);
    assert.deepEqual(r.body, { error: "unavailable" });
    const a = await getAvailability("2026-12-08", new Date("2026-12-06T18:00:00Z"), FIXTURE);
    assert.equal(a.slots.length, 7);
  } finally {
    process.env = prev;
    __resetConfig();
    __setStore(undefined);
  }
});
