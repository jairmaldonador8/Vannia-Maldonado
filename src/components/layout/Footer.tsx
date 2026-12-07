import Link from "next/link";
import { content } from "@/content";
import { InstallButton } from "@/components/pwa/InstallButton";
import { NAV_LINKS } from "./nav";

export function Footer() {
  const { doctor } = content;
  return (
    <footer id="contacto" className="relative overflow-hidden bg-ink text-bone">
      <div className="wrap section !pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="t-eyebrow !text-peach">Contacto</p>
            <p className="t-h1 mt-5 !text-bone">
              Hablemos de <span className="t-em !text-peach">tu historia.</span>
            </p>
            <a href={`tel:${doctor.phoneE164}`} className="mt-8 inline-block font-display text-3xl text-bone link-underline sm:text-4xl t-num">
              {doctor.phoneDisplay}
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6 lg:pt-3">
            <div>
              <h2 className="t-eyebrow !text-peach">Consultorio</h2>
              <address className="mt-4 text-[0.95rem] not-italic leading-relaxed text-bone/80">
                {doctor.address}
                <br />
                {doctor.city}
              </address>
              {doctor.mapsUrl && (
                <a href={doctor.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-[0.95rem] text-peach">
                  Cómo llegar<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
                </a>
              )}
            </div>
            <div>
              <h2 className="t-eyebrow !text-peach">Explora</h2>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-bone/80">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline hover:text-bone">{l.label}</Link>
                  </li>
                ))}
                <li><Link href="/casos" className="link-underline hover:text-bone">Todos los casos</Link></li>
                <li><Link href="/agendar" className="link-underline hover:text-bone">Agendar</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="t-eyebrow !text-peach">Sígueme</h2>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-bone/80">
                {doctor.socials.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-bone">
                      {s.label}<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
                    </a>
                  </li>
                ))}
                <li><InstallButton className="link-underline text-left hover:text-bone" /></li>
              </ul>
            </div>
          </div>
        </div>
        <p aria-hidden="true" className="font-display mt-20 select-none text-[clamp(3rem,13vw,11rem)] italic leading-[0.85] tracking-[-0.04em] text-bone/[0.07]">
          Vannia Maldonado
        </p>
        <div className="mt-10 flex flex-col gap-3 border-t border-bone/15 pt-6 text-[0.8125rem] text-bone/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {doctor.name}. {doctor.credentials.find((c) => c.startsWith("Cédula")) ?? ""}</p>
          <Link href="/aviso-de-privacidad" className="link-underline hover:text-bone">Aviso de privacidad</Link>
        </div>
      </div>
    </footer>
  );
}
