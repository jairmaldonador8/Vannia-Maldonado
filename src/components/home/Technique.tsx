import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

// Technique comparison is editorial copy specific to this section (not in SiteContent).
const COMPARISON = [
  { row: "Corte óseo", classic: "Martillo y formón", ultra: "Ondas ultrasónicas selectivas" },
  { row: "Daño a tejidos blandos", classic: "Trauma significativo", ultra: "Mínimo; preserva tejidos" },
  { row: "Inflamación", classic: "Severa, hasta 3 semanas", ultra: "Reducida; recuperación más rápida" },
  { row: "Moretones", classic: "Pronunciados y prolongados", ultra: "Mucho menores" },
  { row: "Resultado estético", classic: "Predecible", ultra: "Más natural y refinado" },
];

const PILLARS = [
  { t: "Resultados naturales", d: "Conservamos la armonía facial y evitamos el aspecto “operado”." },
  { t: "Recuperación amable", d: "Menos inflamación y moretones; vida social más pronto." },
  { t: "Funcional y estético", d: "Mejoramos la respiración mientras refinamos la forma." },
  { t: "Planeación digital", d: "Visualizamos juntas el resultado antes del quirófano." },
];

export function Technique() {
  return (
    <section id="servicios" aria-labelledby="tecnica-title" className="section">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal><p className="t-eyebrow">La técnica</p></Reveal>
            <h2 id="tecnica-title" className="t-h1 mt-5">
              <WordsReveal text="Rinoplastia *ultrasónica.*" />
            </h2>
            <Reveal delay={0.1}>
              <p className="t-lead mt-8">
                Con ondas ultrasónicas de alta precisión esculpimos el hueso nasal con una delicadeza imposible para el instrumental tradicional: cirugías más predecibles, menos trauma y recuperaciones notablemente más amables.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <Reveal as="li" key={p.t} delay={0.06 * i} className="border-t border-line pt-5">
                  <h3 className="t-h3 !text-[1.3rem]">{p.t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{p.d}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-cream shadow-[var(--shadow-soft)]">
              <table className="w-full border-collapse text-left text-[0.9375rem]">
                <caption className="px-6 pt-6 text-left font-display text-2xl">Tradicional vs. ultrasónica</caption>
                <thead>
                  <tr className="text-[0.6875rem] uppercase tracking-[0.18em] text-mocha-deep">
                    <th scope="col" className="px-6 pb-3 pt-5 font-semibold"><span className="sr-only">Aspecto</span></th>
                    <th scope="col" className="px-3 pb-3 pt-5 font-semibold">Tradicional</th>
                    <th scope="col" className="px-6 pb-3 pt-5 font-semibold">Ultrasónica</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((r) => (
                    <tr key={r.row} className="border-t border-line align-top">
                      <th scope="row" className="px-6 py-4 font-medium">{r.row}</th>
                      <td className="px-3 py-4 text-ink-soft">{r.classic}</td>
                      <td className="bg-peach-light/60 px-6 py-4 font-medium">{r.ultra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        <div className="mt-28 lg:mt-40">
          <Reveal><p className="t-eyebrow">Áreas de práctica</p></Reveal>
          <h3 className="t-h2 mt-4 max-w-3xl">
            <WordsReveal text="Servicios *médico-quirúrgicos.*" />
          </h3>
          <ul className="mt-14 border-t border-line">
            {content.services.map((s, i) => (
              <Reveal as="li" key={s.id} className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-10">
                <span aria-hidden="true" className="t-num font-display text-5xl font-light text-mocha lg:col-span-1 lg:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                <div className="lg:col-span-5">
                  <h4 className="t-h3">{s.name}</h4>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{s.summary}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-2 lg:col-span-6">
                  {s.details.map((d) => (
                    <li key={d} className="rounded-full border border-line bg-cream px-4 py-1.5 text-[0.875rem] text-ink-soft">{d}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
