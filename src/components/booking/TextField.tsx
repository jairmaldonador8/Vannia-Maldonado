import { useId } from "react";

type Props = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
  multiline?: boolean;
  counter?: string;
  type?: "text" | "tel" | "email";
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email";
};

const CONTROL =
  "w-full rounded-xl border bg-bone px-4 py-3 text-ink placeholder:text-ink-soft/70 transition-colors duration-300 focus:border-ink";

export function TextField({ label, name, value, onChange, error, hint, optional, multiline, counter, type = "text", autoComplete, inputMode }: Props) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, counter && `${id}-count`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name,
    value,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    className: `${CONTROL} ${error ? "border-[#8a2b1d]" : "border-mocha-dark/60"}`,
  } as const;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-ink-soft"> (opcional)</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={4} className={`${shared.className} resize-y`} />
      ) : (
        <input {...shared} type={type} inputMode={inputMode} className={`${shared.className} min-h-12`} />
      )}
      <div className="mt-1.5 flex justify-between gap-4 text-sm">
        <div>
          {hint && (
            <p id={`${id}-hint`} className="text-ink-soft">
              {hint}
            </p>
          )}
          {error && (
            <p id={`${id}-error`} className="font-medium text-[#8a2b1d]">
              {error}
            </p>
          )}
        </div>
        {counter && (
          <p id={`${id}-count`} className="t-num shrink-0 text-ink-soft">
            {counter}
          </p>
        )}
      </div>
    </div>
  );
}
