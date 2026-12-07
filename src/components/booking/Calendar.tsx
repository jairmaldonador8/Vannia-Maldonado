"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { addDays, addMonths, format, getDaysInMonth, getISODay } from "date-fns";
import { es } from "date-fns/locale";
import {
  daysPath,
  daysSchema,
  formatDay,
  formatMonth,
  parseDay,
  shiftMonth,
  toDayKey,
  todayInMerida,
} from "@/lib/client/booking";
import { RemoteStatus } from "./RemoteStatus";
import { useRemote } from "./useRemote";

const MAX_MONTHS_AHEAD = 6;
const MONDAY = parseDay("2024-01-01");
const WEEKDAYS = Array.from({ length: 7 }, (_, i) => {
  const d = addDays(MONDAY, i);
  return { short: format(d, "EEEEEE", { locale: es }), full: format(d, "EEEE", { locale: es }) };
});

type Props = { selected: string | null; onSelect: (day: string) => void };

export function Calendar({ selected, onSelect }: Props) {
  const [today] = useState(todayInMerida);
  const currentMonth = today.slice(0, 7);
  const lastMonth = shiftMonth(currentMonth, MAX_MONTHS_AHEAD);

  const [month, setMonth] = useState((selected ?? today).slice(0, 7));
  const [focusDay, setFocusDay] = useState<string | null>(null);
  const gridRef = useRef<HTMLTableElement>(null);
  const pendingFocus = useRef<string | null>(null);

  const { state, retry } = useRemote(daysPath(month), daysSchema);
  const availability = state.status === "ready" ? new Map(state.data.days.map((d) => [d.date, d.available])) : null;
  const isEnabled = (day: string) => day >= today && availability?.get(day) === true;

  // Cells: Monday-first, leading blanks, padded to full weeks.
  const first = parseDay(`${month}-01`);
  const days = Array.from({ length: getDaysInMonth(first) }, (_, i) => toDayKey(addDays(first, i)));
  const cells: (string | null)[] = [...Array<null>(getISODay(first) - 1).fill(null), ...days];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));

  const inMonth = (day: string | null): day is string => day !== null && day.startsWith(month);
  const tabDay = inMonth(focusDay) ? focusDay : inMonth(selected) ? selected : (days.find(isEnabled) ?? days[0]);
  const enabledCount = days.filter(isEnabled).length;

  // Moves focus after a cross-month keyboard jump has rendered.
  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${target}"]`)?.focus();
  });

  function moveTo(day: string) {
    const targetMonth = day.slice(0, 7);
    if (targetMonth < currentMonth || targetMonth > lastMonth) return;
    pendingFocus.current = day;
    setFocusDay(day);
    setMonth(targetMonth);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTableElement>) {
    const from = (event.target as HTMLElement).closest<HTMLElement>("[data-day]")?.dataset.day;
    if (!from) return;
    const date = parseDay(from);
    const offset = getISODay(date) - 1;
    const next: Record<string, Date> = {
      ArrowLeft: addDays(date, -1),
      ArrowRight: addDays(date, 1),
      ArrowUp: addDays(date, -7),
      ArrowDown: addDays(date, 7),
      Home: addDays(date, -offset),
      End: addDays(date, 6 - offset),
      PageUp: addMonths(date, -1),
      PageDown: addMonths(date, 1),
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    moveTo(toDayKey(next[event.key]));
  }

  const readyMessage =
    enabledCount === 0
      ? `No hay días disponibles en ${formatMonth(month)}. Prueba con otro mes.`
      : `${enabledCount} ${enabledCount === 1 ? "día disponible" : "días disponibles"} en ${formatMonth(month)}.`;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Mes anterior"
          disabled={month <= currentMonth}
          onClick={() => setMonth(shiftMonth(month, -1))}
          className="grid size-11 place-items-center rounded-full border border-mocha-dark/50 text-ink transition-colors hover:bg-ink hover:text-bone disabled:pointer-events-none disabled:opacity-35"
        >
          <Chevron direction="left" />
        </button>
        <h4 className="t-h3 first-letter:uppercase">{formatMonth(month)}</h4>
        <button
          type="button"
          aria-label="Mes siguiente"
          disabled={month >= lastMonth}
          onClick={() => setMonth(shiftMonth(month, 1))}
          className="grid size-11 place-items-center rounded-full border border-mocha-dark/50 text-ink transition-colors hover:bg-ink hover:text-bone disabled:pointer-events-none disabled:opacity-35"
        >
          <Chevron direction="right" />
        </button>
      </div>

      <table
        ref={gridRef}
        role="grid"
        aria-label={`Calendario de ${formatMonth(month)}`}
        aria-busy={state.status === "loading"}
        onKeyDown={onKeyDown}
        className={`w-full table-fixed border-separate border-spacing-1 transition-opacity duration-300 ${
          state.status === "ready" ? "" : "opacity-60"
        }`}
      >
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d.full} scope="col" abbr={d.full} className="pb-1 text-center text-xs font-semibold uppercase tracking-wider text-ink-soft">
                {d.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, i) => {
                if (!day) return <td key={i} aria-hidden="true" />;
                const enabled = isEnabled(day);
                const isSelected = day === selected;
                return (
                  <td key={day} role="gridcell" aria-selected={isSelected} className="p-0 text-center">
                    <button
                      type="button"
                      data-day={day}
                      tabIndex={day === tabDay ? 0 : -1}
                      aria-disabled={!enabled}
                      aria-current={day === today ? "date" : undefined}
                      aria-label={enabled ? formatDay(day) : `${formatDay(day)}, no disponible`}
                      onFocus={() => setFocusDay(day)}
                      onClick={() => {
                        if (enabled) onSelect(day);
                      }}
                      className={`t-num mx-auto grid aspect-square min-h-11 w-full max-w-14 place-items-center rounded-full text-[0.9375rem] font-medium transition-[background-color,color,transform] duration-300 ${
                        isSelected
                          ? "bg-ink text-bone"
                          : enabled
                            ? "text-ink hover:bg-peach-light active:scale-95"
                            : "cursor-not-allowed text-ink/35"
                      } ${day === today && !isSelected ? "ring-1 ring-mocha-deep" : ""}`}
                    >
                      {Number(day.slice(8))}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <RemoteStatus
          state={state}
          loading={`Cargando disponibilidad de ${formatMonth(month)}…`}
          ready={readyMessage}
          onRetry={retry}
        />
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"} />
    </svg>
  );
}
