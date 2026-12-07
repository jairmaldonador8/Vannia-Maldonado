import type { Metadata } from "next";
import { privacy } from "@/content";
import { cleanParagraphs, stripPlaceholders } from "@/lib/client/privacy-text";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad de la Dra. Vannia Maldonado: qué datos tratamos, para qué y cómo ejercer tus derechos.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

const fmt = new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" });

export default function PrivacyPage() {
  return (
    <div className="wrap pb-24 pt-[calc(var(--header-h)+4rem)] sm:pt-[calc(var(--header-h)+6rem)]">
      <header className="max-w-3xl">
        <p className="t-eyebrow">Legal</p>
        <h1 className="t-h1 mt-5">Aviso de <span className="t-em">privacidad.</span></h1>
        <p className="mt-5 text-sm text-ink-soft">Última actualización: <time dateTime={privacy.updatedAt}>{fmt.format(new Date(privacy.updatedAt))}</time></p>
        <p className="t-lead mt-8 rounded-[1.5rem] border border-line bg-cream p-6 !text-[1rem]">{stripPlaceholders(privacy.simplified)}</p>
      </header>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <nav aria-label="Contenido" className="lg:col-span-3">
          <ol className="space-y-2 text-sm lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            {privacy.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="link-underline text-ink-soft hover:text-ink">
                  <span className="t-num">{i + 1}.</span> {stripPlaceholders(s.title)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl space-y-14 lg:col-span-8 lg:col-start-5">
          {privacy.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-28">
              <h2 id={`${s.id}-t`} className="t-h3"><span className="t-num text-mocha-deep">{i + 1}. </span>{stripPlaceholders(s.title)}</h2>
              <div className="mt-4 space-y-4">
                {cleanParagraphs(s.body).map((p, j) => (
                  <p key={j} className="t-body">{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
