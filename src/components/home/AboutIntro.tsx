"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { PortraitMedia } from "./PortraitMedia";

/** Portrait grows from a thin vertical slit to the full frame as it enters (scroll-linked). */
export function AboutIntro() {
  const { doctor } = content;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "center 55%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [46, 0]);
  const clipPath = useTransform(inset, (v) => `inset(0% ${v}% 0% ${v}%)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const highlights = (doctor.training ?? []).filter((t) => ["Especialidad", "Fellowship", "Certificación"].includes(t.kind));

  return (
    <section id="sobre-mi" aria-labelledby="intro-title" className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div ref={ref} className="mx-auto w-full max-w-[28rem] lg:col-span-5 lg:max-w-none">
          <motion.div style={{ clipPath }} className="about-clip relative aspect-[4/5] overflow-hidden bg-paper">
            <motion.div style={{ scale }} className="about-img absolute inset-0">
              <PortraitMedia sizes="(min-width:1024px) 40vw, 92vw" />
            </motion.div>
          </motion.div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="t-cap text-mocha-deep">Sobre mí</p>
          <Reveal delay={0.08}>
            <h2 id="intro-title" className="t-h2 mt-5">{doctor.name}</h2>
          </Reveal>
          <p className="t-lead mt-6">{doctor.bioExcerpt ?? doctor.shortBio}</p>
          <Reveal delay={0.22}>
            <ul className="mt-8 space-y-1 border-t border-line pt-6 text-[0.875rem] leading-relaxed text-ink-soft">
              {highlights.map((t) => (
                <li key={t.kind + t.title}><span className="t-cap mr-3 text-mocha-deep">{t.kind}</span>{t.title}{t.place ? ` · ${t.place}` : ""}</li>
              ))}
            </ul>
            <Link href="/sobre-mi" className="t-cap link-underline mt-8 inline-block">Conoce mi historia <span aria-hidden="true">→</span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
