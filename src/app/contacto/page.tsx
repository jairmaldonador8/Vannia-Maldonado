import type { Metadata } from "next";
import { content } from "@/content";
import { BookingSection } from "@/components/home/BookingSection";
import { whatsappLink } from "@/lib/client/site";

export const metadata: Metadata = {
  title: "Contacto y citas",
  description: "Agenda tu valoración en línea, escribe por WhatsApp o llama al consultorio de la Dra. Vannia Maldonado en Mérida, Yucatán.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const { doctor } = content;
  const row = "border-t border-line py-6";
  return (
    <>
      <section aria-labelledby="contacto-title" className="wrap pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <p className="t-cap text-mocha-deep">Contacto</p>
        <h1 id="contacto-title" className="t-h1 mt-5">Estoy para <span className="t-em">escucharte.</span></h1>
        <dl className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          <div className={row}>
            <dt className="t-cap text-mocha-deep">Teléfono</dt>
            <dd className="mt-3"><a href={`tel:${doctor.phoneE164}`} className="link-underline t-num font-display text-2xl font-light">{doctor.phoneDisplay}</a></dd>
          </div>
          <div className={row}>
            <dt className="t-cap text-mocha-deep">WhatsApp</dt>
            <dd className="mt-3"><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline font-display text-2xl font-light">Escríbeme<span className="sr-only"> (se abre en una pestaña nueva)</span></a></dd>
          </div>
          <div className={row}>
            <dt className="t-cap text-mocha-deep">Consultorio</dt>
            <dd className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
              {doctor.address}
              {doctor.mapsUrl && (
                <>
                  <br />
                  <a href={doctor.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">Ver en el mapa<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗</a>
                </>
              )}
            </dd>
          </div>
          {doctor.email && (
            <div className={row}>
              <dt className="t-cap text-mocha-deep">Correo</dt>
              <dd className="mt-3 break-words"><a href={`mailto:${doctor.email}`} className="link-underline text-[0.9375rem]">{doctor.email}</a></dd>
            </div>
          )}
          <div className={row}>
            <dt className="t-cap text-mocha-deep">Redes y opiniones</dt>
            <dd className="mt-3 flex flex-col items-start gap-1 text-[0.9375rem]">
              {doctor.socials.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline">{s.label}<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗</a>
              ))}
            </dd>
          </div>
          {doctor.secondaryLocation && (
            <div className={row}>
              <dt className="t-cap text-mocha-deep">{doctor.secondaryLocation.name}</dt>
              <dd className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{doctor.secondaryLocation.note}</dd>
            </div>
          )}
          {doctor.schedule && (
            <div className={row}>
              <dt className="t-cap text-mocha-deep">Horarios en Mérida</dt>
              <dd className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{doctor.schedule}</dd>
            </div>
          )}
          {doctor.payment && (
            <div className={row}>
              <dt className="t-cap text-mocha-deep">Pagos</dt>
              <dd className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{doctor.payment}</dd>
            </div>
          )}
        </dl>
      </section>
      <BookingSection />
    </>
  );
}
