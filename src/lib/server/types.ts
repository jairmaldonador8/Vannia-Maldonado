import type { BookingReason } from "@/content/types";

export type { BookingReason };

export type Slot = { start: string; end: string };
export type Interval = { start: Date; end: Date };

export type BookingRecord = {
  id: string;
  start: Date;
  end: Date;
  status: "confirmed" | "cancelled";
  name: string;
  phone: string; // E.164
  email: string | null;
  reason: BookingReason;
  notes: string | null;
  consentAt: Date;
  privacyVersion: string;
};

export type NewBooking = Omit<BookingRecord, "id" | "status" | "consentAt"> & {
  privacyVersion: string;
};

export const REASON_LABELS: Record<BookingReason, string> = {
  rinoplastia: "Rinoplastia",
  septoplastia: "Septoplastia",
  valoracion: "Valoración",
  otro: "Otro",
};
