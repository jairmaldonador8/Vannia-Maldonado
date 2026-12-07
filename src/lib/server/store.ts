import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getConfig } from "./config";
import type { BookingRecord, Interval, NewBooking } from "./types";

export class SlotTakenError extends Error {
  constructor() {
    super("slot_taken");
  }
}

export interface BookingStore {
  listActive(range: Interval): Promise<Interval[]>;
  countActiveByPhone(phone: string, from: Date): Promise<number>;
  create(b: NewBooking): Promise<BookingRecord>;
  markNotifications(id: string, flags: { calendarEventId?: string | null; whatsappNotified?: boolean }): Promise<void>;
}

// ---------- Memoria (modo mock) ----------

class MemoryStore implements BookingStore {
  rows: BookingRecord[] = [];

  async listActive({ start, end }: Interval) {
    return this.rows
      .filter((r) => r.status === "confirmed" && r.start < end && r.end > start)
      .map((r) => ({ start: r.start, end: r.end }));
  }

  async countActiveByPhone(phone: string, from: Date) {
    return this.rows.filter((r) => r.status === "confirmed" && r.phone === phone && r.start >= from).length;
  }

  async create(b: NewBooking) {
    const clash = this.rows.some((r) => r.status === "confirmed" && r.start < b.end && r.end > b.start);
    if (clash) throw new SlotTakenError();
    const rec: BookingRecord = { ...b, id: randomUUID(), status: "confirmed", consentAt: new Date() };
    this.rows.push(rec);
    return rec;
  }

  async markNotifications() {}
}

// ---------- Supabase ----------

type Row = {
  id: string;
  start_at: string;
  end_at: string;
  status: "confirmed" | "cancelled";
  name: string;
  phone: string;
  email: string | null;
  reason: BookingRecord["reason"];
  notes: string | null;
  consent_at: string;
  privacy_version: string;
};

function fromRow(r: Row): BookingRecord {
  return {
    id: r.id,
    start: new Date(r.start_at),
    end: new Date(r.end_at),
    status: r.status,
    name: r.name,
    phone: r.phone,
    email: r.email,
    reason: r.reason,
    notes: r.notes,
    consentAt: new Date(r.consent_at),
    privacyVersion: r.privacy_version,
  };
}

class SupabaseStore implements BookingStore {
  private db: SupabaseClient;
  constructor(db: SupabaseClient) {
    this.db = db;
  }

  async listActive({ start, end }: Interval) {
    const { data, error } = await this.db
      .from("bookings")
      .select("start_at,end_at")
      .eq("status", "confirmed")
      .lt("start_at", end.toISOString())
      .gt("end_at", start.toISOString());
    if (error) throw new Error(`supabase listActive: ${error.message}`);
    return (data ?? []).map((r) => ({ start: new Date(r.start_at), end: new Date(r.end_at) }));
  }

  async countActiveByPhone(phone: string, from: Date) {
    const { count, error } = await this.db
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("status", "confirmed")
      .eq("phone", phone)
      .gte("start_at", from.toISOString());
    if (error) throw new Error(`supabase count: ${error.message}`);
    return count ?? 0;
  }

  async create(b: NewBooking) {
    const { data, error } = await this.db
      .from("bookings")
      .insert({
        start_at: b.start.toISOString(),
        end_at: b.end.toISOString(),
        name: b.name,
        phone: b.phone,
        email: b.email,
        reason: b.reason,
        notes: b.notes,
        consent_at: new Date().toISOString(),
        privacy_version: b.privacyVersion,
      })
      .select()
      .single();
    if (error) {
      // 23505 unique_violation, 23P01 exclusion_violation
      if (error.code === "23505" || error.code === "23P01") throw new SlotTakenError();
      throw new Error(`supabase insert: ${error.message}`);
    }
    return fromRow(data as Row);
  }

  async markNotifications(id: string, flags: { calendarEventId?: string | null; whatsappNotified?: boolean }) {
    const patch: Record<string, unknown> = {};
    if (flags.calendarEventId !== undefined) patch.calendar_event_id = flags.calendarEventId;
    if (flags.whatsappNotified !== undefined) patch.whatsapp_notified = flags.whatsappNotified;
    if (!Object.keys(patch).length) return;
    const { error } = await this.db.from("bookings").update(patch).eq("id", id);
    if (error) throw new Error(`supabase update: ${error.message}`);
  }
}

const g = globalThis as unknown as { __bookingStore?: BookingStore };

export function getStore(): BookingStore {
  if (g.__bookingStore) return g.__bookingStore;
  const { supabase } = getConfig();
  g.__bookingStore = supabase
    ? new SupabaseStore(createClient(supabase.url, supabase.serviceRoleKey, { auth: { persistSession: false } }))
    : new MemoryStore();
  return g.__bookingStore;
}

/** Solo para pruebas. */
export function __setStore(s: BookingStore | undefined) {
  g.__bookingStore = s;
}
export { MemoryStore as __MemoryStore };
