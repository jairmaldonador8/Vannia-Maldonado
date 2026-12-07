import Link from "next/link";
import { content } from "@/content";
import { Wordmark } from "@/components/brand/Wordmark";
import { NAV_ALL } from "./nav";

const head = "t-cap text-mocha-deep";
const link = "t-nav link-underline inline-block max-w-full py-1.5 text-ink [overflow-wrap:anywhere] hover:text-mocha-deep";

export function Footer() {
  const { doctor } = content;
  return (
    <footer className="overflow-hidden border-t border-line bg-white">
      <div className="wrap pt-16 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <h2 className={head}>Consultorio</h2>
            <address className="mt-5 max-w-[34ch] text-[0.875rem] not-italic leading-relaxed text-ink-soft">{doctor.address}</address>
            {doctor.secondaryLocation && (
              <p className="mt-3 max-w-[34ch] text-[0.875rem] leading-relaxed text-ink-soft">{doctor.secondaryLocation.name}: {doctor.secondaryLocation.note}</p>
            )}
            {doctor.mapsUrl && (
              <a href={doctor.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-3`}>
                Cómo llegar<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
              </a>
            )}
          </div>
          <nav aria-label="Explora" className="lg:col-span-3 lg:col-start-6">
            <h2 className={head}>Explora</h2>
            <ul className="mt-4">
              {NAV_ALL.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3 lg:col-start-9">
            <h2 className={head}>Contacto</h2>
            <ul className="mt-4">
              <li><a href={`tel:${doctor.phoneE164}`} className={`${link} t-num`}>{doctor.phoneDisplay}</a></li>
              {doctor.email && <li><a href={`mailto:${doctor.email}`} className={`${link} normal-case tracking-normal break-all`}>{doctor.email}</a></li>}
              {doctor.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
                  </a>
                </li>
              ))}
              <li><Link href="/aviso-de-privacidad" className={link}>Aviso de privacidad</Link></li>
            </ul>
          </div>
        </div>

        <div aria-hidden="true" className="mt-20 flex justify-center lg:mt-28" style={{ ["--wm-w" as string]: "min(calc(100vw - 3rem), 110rem)" }}>
          <Wordmark className="w-full text-center text-ink/90 [&_.wm-word]:animate-none" />
        </div>

        <p className="t-nav border-t border-line pb-24 pt-6 text-center text-ink-soft sm:pb-8">
          {doctor.legalLine ?? `© 2026 ${doctor.name}`}
        </p>
      </div>
    </footer>
  );
}
