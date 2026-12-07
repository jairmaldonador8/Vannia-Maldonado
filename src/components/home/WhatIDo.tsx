import Link from "next/link";
import { whatIDo } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

export function WhatIDo() {
  return (
    <section id="servicios" aria-labelledby="hago-title" className="section">
      <div className="wrap">
        <Reveal><p className="t-cap text-mocha-deep">Lo que hago</p></Reveal>
        <h2 id="hago-title" className="sr-only">Lo que hago</h2>
        <ul className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {whatIDo.map((s, i) => (
            <Reveal as="li" key={s.id} delay={0.07 * i} className="group border-b border-line py-10 sm:pr-10 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-8 lg:first:pl-0">
              <span aria-hidden="true" className="t-num t-cap text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display mt-10 text-[1.75rem] font-light leading-tight tracking-[-0.015em] lg:min-h-[5.5rem]">{s.title}</h3>
              <p className="mt-4 max-w-[30ch] text-[0.9375rem] leading-relaxed text-ink-soft">{s.text}</p>
              <Link href={s.href} className="t-cap link-underline mt-8 inline-block">
                Más información <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
