"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { content } from "@/content";
import { WordsReveal } from "@/components/motion/WordsReveal";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const FADE = 0.035;

function Slide({ p, i, n, children, className = "" }: { p: MotionValue<number>; i: number; n: number; children: React.ReactNode; className?: string }) {
  const a = i / n;
  const b = (i + 1) / n;
  const first = i === 0;
  const last = i === n - 1;
  const opacity = useTransform(p, [a, a + FADE, b - FADE, b], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(p, [a, a + FADE, b - FADE, b], [first ? 0 : 18, 0, 0, last ? 0 : -18]);
  return (
    <motion.div style={{ opacity, y }} className={`col-start-1 row-start-1 ${className}`}>
      {children}
    </motion.div>
  );
}

function StepLabel({ p, i, n, children }: { p: MotionValue<number>; i: number; n: number; children: string }) {
  const opacity = useTransform(p, (v) => 1 - 0.65 * Math.min(1, Math.max(0, (Math.abs(v * n - (i + 0.5)) - 0.5) / 0.5)));
  return (
    <motion.li style={{ opacity }} className="min-w-0">
      <span className="t-cap t-num block text-mocha-deep">{pad(i)}</span>
      <span className="t-cap mt-1 block leading-snug text-ink">{children}</span>
    </motion.li>
  );
}

/** Desktop: pinned, steps advance with scroll. */
function Pinned() {
  const { steps } = content.journey!;
  const n = steps.length;
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] });
  const fill = useTransform(p, [0, 1], [1 / n / 2, 1 - 1 / n / 2]);
  return (
    <div ref={track} className="journey-pinned relative hidden h-[460svh] lg:block motion-reduce:hidden">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[var(--header-h)]">
        <div className="wrap w-full">
          <div className="grid grid-cols-12 items-center gap-x-8">
            <div className="col-span-4 grid">
              {steps.map((s, i) => (
                <Slide key={s.label} p={p} i={i} n={n}>
                  <span aria-hidden="true" className="t-num block font-display font-extralight leading-none tracking-[-0.04em] text-ink text-[clamp(6rem,30svh,15rem)]" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}>
                    {pad(i)}
                  </span>
                </Slide>
              ))}
            </div>
            <div className="col-span-6 col-start-6 grid">
              {steps.map((s, i) => (
                <Slide key={s.label} p={p} i={i} n={n}>
                  <h3 className="t-h2">{s.label}</h3>
                  <p className="t-lead mt-5 max-w-[34ch]">{s.text}</p>
                </Slide>
              ))}
            </div>
          </div>
          <div className="mt-[clamp(2rem,9svh,6rem)]">
            <div className="relative h-px w-full bg-line">
              <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-ink" />
            </div>
            <ol className="mt-5 grid gap-x-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
              {steps.map((s, i) => (
                <StepLabel key={s.label} p={p} i={i} n={n}>{s.label}</StepLabel>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile / reduced motion / no-JS: vertical timeline, the line draws down as you scroll. */
function Vertical() {
  const { steps } = content.journey!;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <div className="wrap">
      <ol ref={ref} className="relative mx-auto max-w-2xl pl-9">
        <span aria-hidden="true" className="absolute bottom-0 left-[0.3125rem] top-1 w-px bg-line">
          <motion.span style={{ scaleY: scrollYProgress }} className="journey-line absolute inset-0 origin-top bg-ink" />
        </span>
        {steps.map((s, i) => (
          <li key={s.label} className="relative pb-14 last:pb-0">
            <span aria-hidden="true" className="absolute -left-9 top-[0.45rem] size-[0.6875rem] rounded-full border border-ink bg-white" />
            <p className="t-cap t-num text-mocha-deep">{pad(i)}</p>
            <h3 className="t-h3 mt-2">{s.label}</h3>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Journey() {
  const j = content.journey;
  if (!j) return null;
  return (
    <section id="recorrido" aria-labelledby="recorrido-title" className="border-t border-line">
      <div className="wrap pt-[var(--section-y)] pb-12 lg:pb-16">
        <p className="t-cap text-mocha-deep">{j.eyebrow}</p>
        <h2 id="recorrido-title" className="t-h2 mt-5 max-w-3xl">
          <WordsReveal text={j.title} />
        </h2>
        <p className="t-lead mt-6 max-w-xl">{j.intro}</p>
      </div>
      <Pinned />
      <div className="journey-static pb-[var(--section-y)] lg:hidden motion-reduce:block">
        <Vertical />
      </div>
    </section>
  );
}
