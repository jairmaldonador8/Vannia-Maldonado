"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

/** Portrait grows from a thin vertical slit to the full frame as it enters (scroll-linked). */
export function AboutIntro() {
  const { doctor } = content;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "center 55%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [46, 0]);
  const clipPath = useTransform(inset, (v) => `inset(0% ${v}% 0% ${v}%)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const credentials = [doctor.credentials[0], doctor.credentials[2]].filter(Boolean);

  return (
    <section id="sobre-mi" aria-labelledby="intro-title" className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div ref={ref} className="mx-auto w-full max-w-[28rem] lg:col-span-5 lg:max-w-none">
          <motion.div style={{ clipPath }} className="about-clip relative aspect-[4/5] overflow-hidden bg-paper">
            <motion.div style={{ scale }} className="about-img absolute inset-0">
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                fill
                sizes="(min-width:1024px) 40vw, 92vw"
                className="object-cover object-[50%_20%]"
              />
            </motion.div>
          </motion.div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal><p className="t-cap text-mocha-deep">Sobre mí</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="intro-title" className="t-h2 mt-5">{doctor.name}</h2>
          </Reveal>
          <Reveal delay={0.16}><p className="t-lead mt-6">{doctor.shortBio}</p></Reveal>
          <Reveal delay={0.22}>
            <ul className="mt-8 space-y-1 border-t border-line pt-6 text-[0.875rem] leading-relaxed text-ink-soft">
              {credentials.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <Link href="/sobre-mi" className="t-cap link-underline mt-8 inline-block">Conoce mi historia <span aria-hidden="true">→</span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
