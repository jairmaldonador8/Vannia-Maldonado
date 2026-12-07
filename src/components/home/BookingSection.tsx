import { content } from "@/content";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Reveal } from "@/components/motion/Reveal";
import { whatsappLink } from "@/lib/client/site";

export function BookingSection({ asPage = false }: { asPage?: boolean }) {
  const { booking, doctor } = content;
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="agendar" aria-labelledby="agendar-title" className={`section relative ${asPage ? "pt-[calc(var(--header-h)+5rem)]" : ""}`}>
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="t-cap text-mocha-deep">Agendar</p>
            <Reveal delay={0.08}>
              <Heading id="agendar-title" className="t-h2 mt-5">
                {booking.title.replace(/\.$/, "")}
                <span className="t-em">.</span>
              </Heading>
            </Reveal>
            <p className="t-lead mt-6">{booking.intro}</p>
            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-3 text-[0.95rem]">
                {booking.reassurance.map((r) => (
                  <li key={r} className="flex items-center gap-3">
                    <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center border border-line text-xs text-mocha-deep">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-sm text-ink-soft">
                ¿Prefieres hablar?{" "}
                <a href={`tel:${doctor.phoneE164}`} className="link-underline font-semibold text-ink t-num">{doctor.phoneDisplay}</a> o por{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-ink">WhatsApp</a>.
              </p>
              {doctor.doctoraliaUrl && booking.doctoraliaLabel && (
                <p className="mt-3 text-sm text-ink-soft">
                  <a href={doctor.doctoraliaUrl} target="_blank" rel="noopener noreferrer" className="t-cap link-underline text-ink">
                    {booking.doctoraliaLabel}<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
                  </a>
                </p>
              )}
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <BookingFlow headingLevel={asPage ? 2 : 3} />
        </div>
      </div>
    </section>
  );
}
