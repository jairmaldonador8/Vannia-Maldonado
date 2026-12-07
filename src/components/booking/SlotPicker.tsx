"use client";

import { formatDay, formatSlotTime, NBSP, slotsPath, slotsSchema } from "@/lib/client/booking";
import { RemoteStatus } from "./RemoteStatus";
import { useRemote } from "./useRemote";

type Props = { day: string; selected: string | null; onSelect: (slotStart: string) => void };

export function SlotPicker({ day, selected, onSelect }: Props) {
  const { state, retry } = useRemote(slotsPath(day), slotsSchema);
  const slots = state.status === "ready" ? state.data.slots : [];

  const readyMessage =
    slots.length === 0
      ? "Ya no quedan horarios este día. Vuelve y elige otra fecha."
      : `${slots.length} ${slots.length === 1 ? "horario disponible" : "horarios disponibles"}. Hora de Mérida.`;

  return (
    <div>
      <p className="t-body mb-5 first-letter:uppercase">{formatDay(day)}</p>
      <fieldset aria-busy={state.status === "loading"}>
        <legend className="sr-only">Horarios disponibles el {formatDay(day)}</legend>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {slots.map((slot) => (
            <label
              key={slot.start}
              className="t-num flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-mocha-dark/50 bg-bone px-3 text-[0.9375rem] font-semibold text-ink transition-[border-color,background-color,color,transform] duration-300 hover:border-ink active:scale-95 has-checked:border-ink has-checked:bg-ink has-checked:text-bone has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-mocha-deep"
            >
              <input
                type="radio"
                name="slot"
                value={slot.start}
                checked={selected === slot.start}
                onChange={() => onSelect(slot.start)}
                className="sr-only"
              />
              {formatSlotTime(slot.start)}
              {NBSP}h
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5">
        <RemoteStatus state={state} loading="Buscando horarios…" ready={readyMessage} onRetry={retry} />
      </div>
    </div>
  );
}
