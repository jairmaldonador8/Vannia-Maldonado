"use client";

import { stripPlaceholders } from "@/lib/client/privacy-text";
import { useEffect, useId, useRef } from "react";
import { privacy } from "@/content";
import { NOTES_MAX, NBSP, type DetailsErrors, type DetailsValues } from "@/lib/client/booking";
import { TextField } from "./TextField";

export const DETAILS_FORM_ID = "booking-details";

type Props = {
  values: DetailsValues;
  errors: DetailsErrors;
  summary: string;
  /** Bumped by the parent after a failed submit so the first invalid field takes focus. */
  focusTick: number;
  onChange: (patch: Partial<DetailsValues>) => void;
  onSubmit: () => void;
};

export function DetailsForm({ values, errors, summary, focusTick, onChange, onSubmit }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const consentId = useId();

  useEffect(() => {
    if (focusTick > 0) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [focusTick]);

  const consentDescribedBy = errors.consent ? `${consentId}-error` : undefined;

  return (
    <form
      ref={formRef}
      id={DETAILS_FORM_ID}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-5"
    >
      <p className="t-body rounded-xl border border-line bg-bone px-4 py-3 text-[0.9375rem]">{summary}</p>

      <TextField label="Nombre completo" name="name" value={values.name} error={errors.name} autoComplete="name" onChange={(name) => onChange({ name })} />
      <TextField
        label="Teléfono"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={values.phone}
        error={errors.phone}
        hint="10 dígitos, o con lada internacional."
        onChange={(phone) => onChange({ phone })}
      />
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        optional
        value={values.email}
        error={errors.email}
        onChange={(email) => onChange({ email })}
      />
      <TextField
        label="Notas"
        name="notes"
        multiline
        optional
        value={values.notes}
        error={errors.notes}
        hint="Cuéntanos brevemente qué te gustaría atender."
        counter={`${values.notes.length}${NBSP}/${NBSP}${NOTES_MAX}`}
        onChange={(notes) => onChange({ notes })}
      />

      {/* Honeypot: invisible to people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] size-px overflow-hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => onChange({ website: e.target.value })}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={consentDescribedBy}
            onChange={(e) => onChange({ consent: e.target.checked })}
            className="mt-1 size-5 shrink-0 cursor-pointer accent-ink"
          />
          <span className="text-[0.9375rem] leading-snug text-ink">{stripPlaceholders(privacy.consentLabel)}</span>
        </label>
        {errors.consent && (
          <p id={`${consentId}-error`} className="mt-1.5 text-sm font-medium text-[#8a2b1d]">
            {errors.consent}
          </p>
        )}
        <details className="group mt-3 rounded-xl border border-line bg-bone">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-sm font-semibold text-ink">
            Resumen del Aviso de Privacidad
            <span aria-hidden="true" className="text-lg leading-none transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="space-y-3 px-4 pb-4 text-sm text-ink-soft">
            <p>{stripPlaceholders(privacy.simplified)}</p>
            <a
              href="/aviso-de-privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-block font-semibold text-ink"
            >
              Leer el Aviso de Privacidad integral<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
            </a>
          </div>
        </details>
      </div>
    </form>
  );
}
