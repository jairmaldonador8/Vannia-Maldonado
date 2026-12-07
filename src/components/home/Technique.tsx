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
    <section id="tecnica" aria-labelledby="tecnica-title" className="section">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal><p className="t-cap text-mocha-deep">La técnica</p></Reveal>
            <h2 id="tecnica-title" className="t-h2 mt-5">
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
            <div className="overflow-x-auto border border-line bg-white">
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
                      <td className="bg-cream px-6 py-4 font-medium">{r.ultra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
