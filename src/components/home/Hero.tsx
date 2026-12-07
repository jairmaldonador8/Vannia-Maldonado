"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/content";
import { WordsReveal } from "@/components/motion/WordsReveal";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  // y only: content stays visible in SSR HTML and before hydration (LCP-safe).
  initial: { y: 18 },
  animate: { y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export function Hero() {
  const { hero, doctor } = content;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const reduce = useReducedMotion();
  const portraitY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"]);
  const circleY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-18%"]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden pt-[calc(var(--header-h)+1.5rem)]">
      {/* atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_10%,var(--color-peach-light),transparent_70%),radial-gradient(40rem_30rem_at_0%_100%,var(--color-paper),transparent_70%)]" />

      <div className="wrap grid min-h-[calc(100svh-var(--header-h))] items-center gap-10 pb-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <motion.p {...rise(0.1)} className="t-eyebrow">
            {hero.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="t-display mt-6" style={{ fontSize: "clamp(3.4rem, 8.6vw, 8.25rem)" }}>
            <WordsReveal text={hero.headline} immediate delay={0.15} />
          </h1>
          <motion.p {...rise(0.45)} className="t-lead mt-8">
            {hero.subhead}
          </motion.p>
          <motion.div {...rise(0.55)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/#agendar" className="btn btn-primary">
              {hero.primaryCta}
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/#casos" className="btn btn-ghost">
              {hero.secondaryCta}
            </Link>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <motion.div aria-hidden="true" style={{ y: circleY }} className="absolute -left-6 top-[8%] size-40 rounded-full bg-peach sm:size-56 lg:-left-16" />
          <motion.div
            initial={{ scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-paper shadow-[var(--shadow-lift)]"
          >
            <motion.div style={{ y: portraitY }} className="absolute inset-x-0 -top-[6%] h-[112%] will-change-transform">
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover object-[50%_20%] [filter:sepia(0.3)_saturate(0.9)_contrast(1.02)]"
              />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-mocha-deep/35 via-transparent to-peach/20 mix-blend-multiply" />
          </motion.div>
          <motion.div
            {...rise(0.8)}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-bone/90 px-6 py-3 text-center shadow-[var(--shadow-soft)] backdrop-blur lg:left-auto lg:right-4 lg:translate-x-0"
          >
            <span className="block font-display text-lg leading-tight">{doctor.name}</span>
            <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-mocha-deep">Otorrinolaringóloga</span>
          </motion.div>
        </div>
      </div>

      <div className="wrap pb-10 pt-6 lg:pt-2">
        <motion.dl {...rise(0.7)} className="grid grid-cols-3 border-t border-line pt-6">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end pr-4">
              <dt className="mt-2 max-w-[14ch] text-[0.8125rem] leading-snug text-ink-soft">{s.label}</dt>
              <dd className="font-display t-num text-[clamp(1.75rem,3.4vw,3rem)] font-light leading-none">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
