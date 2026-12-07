import { content, type BookingReason } from "@/content";

type Props = { value: BookingReason | null; onChange: (reason: BookingReason) => void };

export function ReasonPicker({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="sr-only">Motivo de la consulta</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {content.booking.reasons.map((reason) => (
          <label
            key={reason.id}
            className="group relative flex min-h-24 cursor-pointer items-center justify-between gap-4 rounded-2xl border border-mocha-dark/50 bg-bone p-5 text-ink transition-[border-color,background-color,color,transform] duration-300 hover:border-ink active:scale-[0.985] has-checked:border-ink has-checked:bg-ink has-checked:text-bone has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-mocha-deep"
          >
            <input
              type="radio"
              name="reason"
              value={reason.id}
              checked={value === reason.id}
              onChange={() => onChange(reason.id)}
              className="sr-only"
            />
            <span className="t-h3 text-[1.35rem]">{reason.label}</span>
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full border border-current opacity-60 transition-opacity group-has-checked:opacity-100"
            >
              <span className="size-2.5 scale-0 rounded-full bg-current transition-transform duration-300 group-has-checked:scale-100" />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
