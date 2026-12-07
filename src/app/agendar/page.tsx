import type { Metadata } from "next";
import { BookingSection } from "@/components/home/BookingSection";

export const metadata: Metadata = {
  title: "Agendar cita",
  description: "Agenda tu valoración con la Dra. Vannia Maldonado en Mérida: elige motivo, fecha y hora en menos de un minuto.",
  alternates: { canonical: "/agendar" },
};

export default function AgendarPage() {
  return <BookingSection asPage />;
}
