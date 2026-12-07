import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/content";
import { CaseCard } from "@/components/cases/CaseCard";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

export const metadata: Metadata = {
  title: "Casos de éxito de rinoplastia ultrasónica",
  description: "Antes y después reales de rinoplastia ultrasónica en Mérida, con la historia, el abordaje y la recuperación de cada paciente.",
  alternates: { canonical: "/casos" },
};

export default function CasosPage() {
  const { cases } = content;
  return (
    <>
      <section aria-labelledby="casos-index-title" className="section pb-0 pt-[calc(var(--header-h)+5rem)] sm:pt-[calc(var(--header-h)+7rem)]">
        <div className="wrap">
          <Reveal><p className="t-eyebrow">Casos de éxito</p></Reveal>
          <h1 id="casos-index-title" className="t-display mt-6 max-w-5xl">
            <WordsReveal text="Historias *reales,* resultados naturales." immediate delay={0.1} />
          </h1>
          <Reveal delay={0.3}><p className="t-lead mt-8">{cases.intro}</p></Reveal>
        </div>
      </section>
      <section aria-label="Listado de casos" className="section !pt-16 lg:!pt-24">
        <div className="wrap">
          <ul className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {cases.items.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:translate-y-14" : ""}>
                <CaseCard study={s} index={i} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" priority={i < 3} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-24 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Imágenes de pacientes reales, con su autorización. Cada paciente es único; los resultados varían según su anatomía, tipo de piel y objetivos. En la consulta usamos simulación digital para visualizar tu resultado.
          </p>
          <div className="mt-12">
            <Link href="/#agendar" className="btn btn-primary">Agenda tu valoración <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
