"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Particles } from "@/components/motion/Particles";
import { statements } from "@/content";

const { first, second, third } = statements;
const base = "font-display font-light leading-[1.02] tracking-[-0.03em] text-ink";
// min(vw, svh) keeps lines inside short (landscape-phone) viewports.
const size = "text-[clamp(2.2rem,min(7.4vw,15svh),7.5rem)]";
// "otorrinolaringología" is one 20-letter word: it needs a smaller floor on phones.
const sizeLong = "text-[clamp(1.5rem,min(6.2vw,12svh),7.5rem)]";

function useWindow(p: MotionValue<number>, a: number, b: number, c: number, d: number) {
  return {
    opacity: useTransform(p, [a, b, c, d], [0, 1, 1, 0]),
    y: useTransform(p, [a, b, c, d], [48, 0, 0, -48]),
  };
}

function Word({ p, at, children }: { p: MotionValue<number>; at: number; children: string }) {
  const opacity = useTransform(p, [at, at + 0.08], [0, 1]);
  const y = useTransform(p, [at, at + 0.08], [28, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block italic text-mocha-deep">
      {children}
    </motion.span>
  );
}

/**
 * Pinned scroll narrative. Both variants are in the DOM and CSS picks one
 * (prefers-reduced-motion → static stack), so there is no hydration swap or layout shift.
 */
export function Statements() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] });
  const one = {
    opacity: useTransform(p, [0, 0.22, 0.3], [1, 1, 0]),
    y: useTransform(p, [0, 0.22, 0.3], [0, 0, -48]),
  };
  const two = useWindow(p, 0.3, 0.38, 0.52, 0.6);
  const lead = useTransform(p, [0.6, 0.66], [0, 1]);
  const tu = useTransform(p, [0.72, 0.78], [0, 1]);

  return (
    <section id="que-hago" aria-label="Lo que hago">
      {/* static stack (reduced motion) */}
      <div className="wrap hidden flex-col gap-24 py-32 motion-reduce:flex">
        <p className={`${base} ${size}`}>{first}</p>
        <p className={`${base} ${sizeLong}`}>{second}</p>
        <p className={`${base} ${size}`}>
          {third.lead} {third.words[0]} y tu {third.words[1]}.
        </p>
      </div>

      {/* pinned scroll-driven variant */}
      <div ref={track} className="relative h-[380svh] motion-reduce:hidden">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <Particles />
          <div className="wrap relative z-10 grid w-full items-center [&>*]:col-start-1 [&>*]:row-start-1">
            <motion.p style={one} className={`${base} ${size}`}>{first}</motion.p>
            <motion.p style={two} className={`${base} ${sizeLong}`}>{second}</motion.p>
            <p className={`${base} ${size} max-w-[14ch]`}>
              <motion.span style={{ opacity: lead }} className="inline-block">{third.lead}</motion.span>{" "}
              <Word p={p} at={0.66}>{third.words[0]}</Word>{" "}
              <motion.span style={{ opacity: tu }} className="inline-block">y tu</motion.span>{" "}
              <Word p={p} at={0.78}>{third.words[1] + "."}</Word>
            </p>
          </div>
          <div aria-hidden="true" className="absolute bottom-10 left-1/2 h-px w-24 -translate-x-1/2 bg-line">
            <motion.div style={{ scaleX: p }} className="h-full origin-left bg-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
