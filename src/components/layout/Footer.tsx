import Link from "next/link";
import { content } from "@/content";
import { InstallButton } from "@/components/pwa/InstallButton";
import { NAV_ALL } from "./nav";

const h = "t-cap text-mocha-deep";
const li = "text-[0.9375rem] text-ink-soft";

export function Footer() {
  const { doctor } = content;
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-light uppercase tracking-[0.05em]">Vannia Maldonado</p>
            <p className="mt-3 max-w-[22ch] text-sm leading-relaxed text-ink-soft">{doctor.title}</p>
          </div>
          <div>
            <h2 className={h}>Consultorio</h2>
            <address className={`${li} mt-4 not-italic leading-relaxed`}>
              {doctor.address}
            </address>
            {doctor.mapsUrl && (
              <a href={doctor.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm">
                Cómo llegar<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
              </a>
            )}
          </div>
          <div>
            <h2 className={h}>Explora</h2>
            <ul className={`${li} mt-4 space-y-2`}>
              {NAV_ALL.map((l) => (
                <li key={l.href}><Link href={l.href} className="link-underline hover:text-ink">{l.label}</Link></li>
              ))}
              <li><Link href="/aviso-de-privacidad" className="link-underline hover:text-ink">Aviso de privacidad</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={h}>Contacto</h2>
            <ul className={`${li} mt-4 space-y-2`}>
              <li><a href={`tel:${doctor.phoneE164}`} className="link-underline t-num hover:text-ink">{doctor.phoneDisplay}</a></li>
              {doctor.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ink">
                    {s.label}<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
                  </a>
                </li>
              ))}
              <li><InstallButton className="link-underline text-left hover:text-ink" /></li>
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-line pt-6 text-[0.8125rem] text-ink-soft">
          © 2026 {doctor.name}. {doctor.credentials.find((c) => c.startsWith("Cédula")) ?? ""}
        </p>
      </div>
    </footer>
  );
}
