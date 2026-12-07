"use client";

import { content } from "@/content";
import { formatSlotDay, formatSlotTime, NBSP, type Confirmation as ConfirmationData } from "@/lib/client/booking";
import { downloadIcs } from "@/lib/client/ics";
import { whatsappLink } from "@/lib/client/site";

type Props = { booking: ConfirmationData; reasonLabel: string; patientName: string; onReset: () => void };

export function Confirmation({ booking, reasonLabel, patientName, onReset }: Props) {
  const { doctor } = content;
  const day = formatSlotDay(booking.start);
  const time = `${formatSlotTime(booking.start)}${NBSP}h`;
  const location = doctor.address;

  const whatsappHref =
    booking.whatsappUrl ??
    whatsappLink(`Hola Dra. Vannia, soy ${patientName}. Agendé una cita para el ${day} a las ${time}.`);

  const rows = [
    ["Motivo", reasonLabel],
    ["Fecha", day],
    ["Hora", `${time} (hora de Mérida)`],
    ["Lugar", location],
  ];

  return (
    <div className="space-y-8">
      <p className="t-body">
        {booking.whatsappNotified
          ? "Te enviamos la confirmación por WhatsApp. Guarda la cita en tu calendario para no olvidarla."
          : "Tu cita quedó registrada. Escríbenos por WhatsApp para que te confirmemos los detalles."}
      </p>

      <dl className="divide-y divide-line rounded-2xl border border-line bg-bone">
        {rows.map(([term, detail]) => (
          <div key={term} className="grid gap-1 px-5 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <dt className="t-eyebrow">{term}</dt>
            <dd className="text-ink first-letter:uppercase">{detail}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            downloadIcs(
              {
                uid: `${booking.id}@vanniamaldonado`,
                start: booking.start,
                end: booking.end,
                summary: `Cita con ${doctor.name}`,
                description: `Motivo: ${reasonLabel}. Teléfono del consultorio: ${doctor.phoneDisplay}.`,
                location,
              },
              "cita-dra-vannia-maldonado.ics",
            )
          }
        >
          Agregar al calendario
        </button>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          Escribir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        <button type="button" className="btn btn-ghost" onClick={onReset}>
          Agendar otra cita
        </button>
      </div>
    </div>
  );
}
