import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonios-title" className="section border-t border-line">
      <div className="wrap">
        <Reveal><p id="testimonios-title" className="t-cap text-mocha-deep">Testimonios</p></Reveal>
        <ul className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-16">
          {content.testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={0.08 * i}>
              <figure className="flex h-full flex-col">
                <blockquote className="font-display flex-1 text-[1.4rem] font-light leading-snug tracking-[-0.01em]">“{t.text}”</blockquote>
                <figcaption className="t-cap mt-8 text-ink-soft">
                  {t.name}
                  {t.procedure && <span> · {t.procedure}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
