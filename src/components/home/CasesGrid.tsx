import Link from "next/link";
import { content } from "@/content";
import { CaseCard } from "@/components/cases/CaseCard";
import { Reveal } from "@/components/motion/Reveal";

export function CasesGrid() {
  const { cases } = content;
  return (
    <section id="casos" aria-labelledby="casos-title" className="pb-24 pt-8 lg:pb-40">
      <div className="mx-auto max-w-[120rem] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <div>
            <Reveal><p className="t-cap text-mocha-deep">Casos de éxito</p></Reveal>
            <h2 id="casos-title" className="font-display mt-4 text-[clamp(1.9rem,3.4vw,3.25rem)] font-light leading-[1.05] tracking-[-0.025em]">
              Resultados reales de pacientes
            </h2>
          </div>
          <Link href="/casos" className="t-cap link-underline self-start sm:self-auto">Ver todos →</Link>
        </div>
        <ul className="grid grid-cols-1 gap-x-3 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {cases.items.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
              <CaseCard study={s} index={i} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
            </Reveal>
          ))}
        </ul>
        <p className="mx-auto mt-16 max-w-2xl text-center text-[0.8125rem] leading-relaxed text-ink-soft">
          Imágenes de pacientes reales, publicadas con su autorización. Los resultados varían según cada persona.
        </p>
      </div>
    </section>
  );
}
