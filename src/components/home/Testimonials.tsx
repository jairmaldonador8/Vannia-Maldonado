import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Testimonials() {
  const { reviews, testimonials } = content;
  return (
    <section aria-labelledby="testimonios-title" className="section border-t border-line">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="t-cap text-mocha-deep">Opiniones de pacientes</p>
            <h2 id="testimonios-title" className="t-h2 mt-5">Lo que dicen <span className="t-em">mis pacientes.</span></h2>
          </div>
          {reviews && (
            <p className="t-cap t-num max-w-sm text-ink-soft lg:text-right">
              {reviews.rating} estrellas · {reviews.count} opiniones en Doctoralia. Lo más mencionado: {reviews.mostMentioned.toLowerCase()}
            </p>
          )}
        </div>
        <ul className="mt-14 grid border-t border-line lg:grid-cols-2 lg:gap-x-16">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name + i} className="border-b border-line py-8">
              <figure className="flex h-full flex-col justify-between gap-6">
                <blockquote className="font-display text-[1.375rem] font-light leading-snug tracking-[-0.01em]">«{t.text}»</blockquote>
                <figcaption className="t-cap t-num text-ink-soft">
                  {t.name}
                  {t.date && <span> · {t.date}</span>}
                  {t.procedure && <span> · {t.procedure}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        {reviews && (
          <p className="mt-12">
            <a href={reviews.url} target="_blank" rel="noopener noreferrer" className="t-cap link-underline">
              Ver las {reviews.count} opiniones en Doctoralia<span className="sr-only"> (se abre en una pestaña nueva)</span> ↗
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
