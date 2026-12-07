import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonios-title" className="section bg-paper">
      <div className="wrap">
        <Reveal><p className="t-eyebrow">Testimonios</p></Reveal>
        <Reveal delay={0.08}>
          <h2 id="testimonios-title" className="t-h2 mt-5 max-w-3xl">
            Lo que cuentan quienes <span className="t-em">ya confiaron.</span>
          </h2>
        </Reveal>
        <ul className="mt-16 grid gap-6 lg:grid-cols-3">
          {content.testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={0.08 * i} className={i === 1 ? "lg:translate-y-10" : ""}>
              <figure className="relative flex h-full flex-col rounded-[1.75rem] border border-line bg-bone p-8 shadow-[var(--shadow-soft)]">
                <span aria-hidden="true" className="font-display absolute right-7 top-3 text-7xl leading-none text-peach">“</span>
                {t.rating && (
                  <p className="text-sm tracking-widest text-mocha-deep" role="img" aria-label={`${t.rating} de 5 estrellas`}>
                    {"★".repeat(t.rating)}
                  </p>
                )}
                <blockquote className="mt-4 flex-1 font-display text-[1.35rem] leading-snug" style={{ fontVariationSettings: '"opsz" 36' }}>
                  {t.text}
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-4 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  {t.procedure && <span className="text-ink-soft"> · {t.procedure}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
