"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { content, type BookingReason } from "@/content";
import {
  DETAILS_FIELDS,
  EMPTY_DETAILS,
  failureMessage,
  formatDay,
  formatSlotTime,
  NBSP,
  postBooking,
  validateDetails,
  type Confirmation as ConfirmationData,
  type DetailsErrors,
  type DetailsValues,
} from "@/lib/client/booking";
import { whatsappLink } from "@/lib/client/site";
import { Calendar } from "./Calendar";
import { Confirmation } from "./Confirmation";
import { DETAILS_FORM_ID, DetailsForm } from "./DetailsForm";
import { ReasonPicker } from "./ReasonPicker";
import { SlotPicker } from "./SlotPicker";
import { STEP_COUNT, Stepper } from "./Stepper";

type Notice = { text: string; retry?: boolean; whatsapp?: boolean };

const TITLES = [
  "¿Cuál es el motivo de tu consulta?",
  "Elige el día",
  "Elige la hora",
  "Tus datos",
  "Tu cita está confirmada",
];

/** `headingLevel`: use 2 when the flow sits directly under a page <h1>. */
export function BookingFlow({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState<BookingReason | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [details, setDetails] = useState<DetailsValues>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [focusTick, setFocusTick] = useState(0);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [booking, setBooking] = useState<ConfirmationData | null>(null);

  const sendingRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);

  // Move focus to the new step's heading (not on first mount).
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const reasonLabel = content.booking.reasons.find((r) => r.id === reason)?.label ?? "";

  function go(next: number, nextNotice: Notice | null = null) {
    setNotice(nextNotice);
    setStep(next);
  }

  function chooseDay(next: string) {
    if (next !== day) setSlot(null);
    setDay(next);
  }

  function changeDetails(patch: Partial<DetailsValues>) {
    setDetails((d) => ({ ...d, ...patch }));
    setErrors((e) => {
      const rest = { ...e };
      for (const key of Object.keys(patch) as (keyof DetailsErrors)[]) delete rest[key];
      return rest;
    });
  }

  async function submit() {
    if (sendingRef.current || !reason || !slot) return;
    const found = validateDetails(details);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setFocusTick((n) => n + 1);
      return;
    }

    sendingRef.current = true;
    setSending(true);
    setNotice(null);
    const result = await postBooking(reason, slot, details);
    sendingRef.current = false;
    setSending(false);

    if (result.ok) {
      setBooking(result.data);
      go(5);
      return;
    }
    switch (result.kind) {
      case "slot_taken":
        // SlotPicker remounts on step 3 and refetches the day's slots.
        setSlot(null);
        go(3, { text: failureMessage("slot_taken") });
        break;
      case "validation": {
        const { reason: reasonError, slotStart, ...rest } = result.fields;
        const inline: DetailsErrors = {};
        for (const key of DETAILS_FIELDS) if (rest[key]) inline[key] = rest[key];
        if (reasonError) go(1, { text: reasonError });
        else if (slotStart) go(3, { text: slotStart });
        else {
          setErrors(inline);
          setFocusTick((n) => n + 1);
          setNotice({ text: failureMessage("validation") });
        }
        break;
      }
      default:
        setNotice({ text: failureMessage(result.kind), retry: true, whatsapp: result.kind === "unavailable" });
    }
  }

  function reset() {
    setReason(null);
    setDay(null);
    setSlot(null);
    setDetails(EMPTY_DETAILS);
    setErrors({});
    setBooking(null);
    go(1);
  }

  const nextReady = (step === 1 && reason) || (step === 2 && day) || (step === 3 && slot);
  const summary = [reasonLabel, day && formatDay(day), slot && `${formatSlotTime(slot)}${NBSP}h`].filter(Boolean).join(" — ");

  let body: ReactNode;
  if (step === 1) body = <ReasonPicker value={reason} onChange={setReason} />;
  else if (step === 2) body = <Calendar selected={day} onSelect={chooseDay} />;
  else if (step === 3 && day) body = <SlotPicker day={day} selected={slot} onSelect={setSlot} />;
  else if (step === 4)
    body = <DetailsForm values={details} errors={errors} summary={summary} focusTick={focusTick} onChange={changeDetails} onSubmit={submit} />;
  else if (booking)
    body = <Confirmation booking={booking} reasonLabel={reasonLabel} patientName={details.name.trim()} onReset={reset} />;

  return (
    <div className="relative rounded-[1.75rem] border border-line bg-cream p-6 shadow-soft sm:p-10 lg:p-14">
      <p role="status" aria-live="polite" className="sr-only">
        {notice?.text}
      </p>
      <Stepper current={step} />

      <motion.div
        key={step}
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10"
      >
        <p className="t-eyebrow">
          Paso <span className="t-num">{step}</span> de <span className="t-num">{STEP_COUNT}</span>
        </p>
        <Heading ref={headingRef} tabIndex={-1} style={{ outline: "none" }} className="t-h2 mt-3 mb-8">
          {TITLES[step - 1]}
        </Heading>

        {body}

        {step < 5 && (
          <>
            {notice && (
              <p className="mt-6 rounded-xl border border-mocha-dark/50 bg-peach-light/60 px-4 py-3 text-[0.9375rem] font-medium text-ink">
                {notice.text}
                {notice.whatsapp && (
                  <>
                    {" "}
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold">
                      Escribir por WhatsApp
                    </a>
                    {" o llama al "}
                    <a href={`tel:${content.doctor.phoneE164}`} className="link-underline t-num font-semibold">{content.doctor.phoneDisplay}</a>.
                  </>
                )}
              </p>
            )}
            <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              {step > 1 ? (
                <button type="button" className="btn btn-ghost" disabled={sending} onClick={() => go(step - 1)}>
                  Atrás
                </button>
              ) : (
                <span />
              )}
              {step < 4 ? (
                <button type="button" className="btn btn-primary" disabled={!nextReady} onClick={() => go(step + 1)}>
                  Continuar
                </button>
              ) : (
                <button type="submit" form={DETAILS_FORM_ID} className="btn btn-primary" disabled={sending}>
                  {sending ? "Enviando…" : notice?.retry ? "Reintentar" : "Confirmar cita"}
                </button>
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
