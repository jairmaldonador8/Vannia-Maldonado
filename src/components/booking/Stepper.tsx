const LABELS = ["Motivo", "Fecha", "Hora", "Datos", "Confirmación"] as const;

export const STEP_COUNT = LABELS.length;

export function Stepper({ current }: { current: number }) {
  return (
    <nav aria-label="Progreso de tu cita">
      <ol className="flex gap-2 sm:gap-3">
        {LABELS.map((label, i) => {
          const n = i + 1;
          const isCurrent = n === current;
          return (
            <li key={label} aria-current={isCurrent ? "step" : undefined} className="flex-1">
              <span
                aria-hidden="true"
                className={`block h-0.5 rounded-full transition-colors duration-500 ${n <= current ? "bg-ink" : "bg-line"}`}
              />
              <span
                className={`mt-2 block text-xs font-semibold tracking-wide ${
                  isCurrent ? "text-ink" : "text-ink-soft max-sm:sr-only"
                }`}
              >
                <span className="t-num">{n}.</span> {label}
                {n < current && <span className="sr-only"> (completado)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
