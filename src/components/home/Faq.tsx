"use client";

import { useId, useState } from "react";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Reveal><p className="t-cap text-mocha-deep">Preguntas frecuentes</p></Reveal>
            <Reveal delay={0.08}>
              <h2 id="faq-title" className="t-h2 mt-5">
                Respuestas a <span className="t-em">tus dudas.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="t-body mt-6">¿Algo más? Escríbeme directamente y te respondo con gusto.</p>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-line">
            {content.faqs.map((f, i) => {
              const isOpen = open === i;
              const btn = `${uid}-b${i}`;
              const panel = `${uid}-p${i}`;
              return (
                <li key={f.q} className="border-b border-line">
                  <h3>
                    <button
                      id={btn}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panel}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[clamp(1.2rem,1.1vw+0.9rem,1.6rem)] leading-snug" style={{ fontVariationSettings: '"opsz" 36' }}>{f.q}</span>
                      <span aria-hidden="true" className="relative size-10 shrink-0 rounded-full border border-ink/20 transition-colors group-hover:bg-ink">
                        <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 bg-ink group-hover:bg-bone" />
                        <span className={`absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform duration-500 group-hover:bg-bone ${isOpen ? "scale-y-0" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panel}
                    role="region"
                    aria-labelledby={btn}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 [transition-timing-function:var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="t-body pb-7 pr-12">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
