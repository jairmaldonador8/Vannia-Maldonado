import Link from "next/link";
import { content } from "@/content";
import { CaseCard } from "@/components/cases/CaseCard";
import { Reveal } from "@/components/motion/Reveal";

export function CasesShowcase() {
  const { cases } = content;
  const [lead, ...rest] = cases.items.slice(0, 4);
  return (
    <section id="casos" aria-labelledby="casos-title" className="section bg-ink text-bone">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><p className="t-eyebrow !text-peach">Casos de éxito</p></Reveal>
            <Reveal delay={0.08}>
              <h2 id="casos-title" className="t-h1 mt-5 max-w-3xl">
                Resultados que <span className="t-em !text-peach">se sienten</span> naturales.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-bone/75">{cases.intro}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <CaseCard study={lead} index={0} tone="dark" sizes="(min-width:1024px) 58vw, 92vw" />
          </Reveal>
          <div className="grid gap-16 lg:col-span-5 lg:pt-32">
            {rest.slice(0, 2).map((s, i) => (
              <Reveal key={s.slug} delay={0.1 * i}>
                <CaseCard study={s} index={i + 1} tone="dark" sizes="(min-width:1024px) 40vw, 92vw" />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-20 flex flex-col items-start gap-5 border-t border-bone/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-bone/65">
            Imágenes de pacientes reales, con su autorización. Cada paciente es único y los resultados varían según su anatomía y objetivos.
          </p>
          <Link href="/casos" className="btn !bg-peach !text-ink hover:!bg-peach-light">
            Ver los {cases.items.length} casos <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
