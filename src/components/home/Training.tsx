import { content } from "@/content";

/** "Formación y certificaciones": type (small caps) · title · institution, hairline rows. */
export function Training({ id }: { id?: string }) {
  const { doctor } = content;
  if (!doctor.training) return null;
  return (
    <section id={id} aria-labelledby="formacion-title" className="section border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="t-cap text-mocha-deep">Trayectoria</p>
          <h2 id="formacion-title" className="t-h2 mt-5">Formación y certificaciones</h2>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-line">
            {doctor.training.map((t) => (
              <li key={t.kind + t.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,0.9fr)]">
                <span className="t-cap text-mocha-deep sm:pt-1.5">{t.kind}</span>
                <span className="font-display text-[1.25rem] font-light leading-snug">{t.title}</span>
                <span className="text-[0.9375rem] leading-snug text-ink-soft sm:col-start-2 lg:col-start-3 lg:pt-1.5">{t.place}</span>
              </li>
            ))}
          </ul>
          <p className="t-cap t-num mt-8 text-ink-soft">
            {doctor.credentials.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
