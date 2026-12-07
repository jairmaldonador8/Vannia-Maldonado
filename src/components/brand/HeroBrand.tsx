"use client";

import { cubicBezier, motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { content } from "@/content";
import { Wordmark } from "./Wordmark";

const ease = cubicBezier(0.65, 0, 0.35, 1);
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Home intro: the wordmark spans the viewport, then travels up and scales down
 * (scroll-linked, transform only) until it docks inside the header's centre slot
 * (#wm-slot). Reduced motion: CSS renders it already docked and this effect is inert.
 */
export function HeroBrand() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollY } = useScroll();
  const scale = useMotionValue(1);
  const y = useMotionValue(0);
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0]);

  useEffect(() => {
    const el = ref.current;
    const slot = document.getElementById("wm-slot");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || !slot || reduce.matches) return;

    let s = 1;
    let dy = 0;
    let range = 1;

    const apply = (v: number) => {
      const e = ease(clamp(v / range));
      scale.set(1 + (s - 1) * e);
      y.set(dy * e);
    };
    const measure = () => {
      // offset* sizes ignore transforms, so we read the natural (big) box without touching the motion values.
      const bigW = el.offsetWidth;
      const bigH = el.offsetHeight;
      const bigTop = el.offsetTop;
      const target = slot.getBoundingClientRect();
      s = target.width / bigW;
      dy = target.top + target.height / 2 - (bigTop + (bigH * s) / 2);
      range = Math.max(1, Math.abs(dy) * 1.1);
      apply(scrollY.get());
    };

    measure();
    const unsub = scrollY.on("change", apply);
    // Geometry reads layout (svh/vw based), so it is stable against the mobile URL bar.
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    window.addEventListener("resize", onResize);
    return () => {
      unsub();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [scrollY, scale, y]);

  return (
    <section aria-label="Presentación" className="relative h-[100svh] min-h-[22rem] motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:pb-16 motion-reduce:pt-[calc(var(--header-h)+6rem)]">
      <motion.h1 ref={ref} className="wm-overlay" style={{ x: "-50%", y, scale }}>
        <Wordmark />
      </motion.h1>
      <motion.div style={{ opacity: cueOpacity }} className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-6 pb-10 motion-reduce:static motion-reduce:pb-0">
        <p className="t-nav max-w-[22rem] px-6 text-center leading-relaxed text-ink-soft sm:max-w-none">Otorrinolaringología · Rinoplastia ultrasónica · Mérida</p>
        {content.hero.trust && (
          <p className="t-cap max-w-[26rem] px-6 text-center !tracking-[0.1em] leading-relaxed text-ink-soft sm:max-w-5xl">
            <a href={content.hero.trust.href} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
              {content.hero.trust.link}<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            {" · "}{content.hero.trust.text}
          </p>
        )}
        <span aria-hidden="true" className="block h-8 w-px origin-top bg-ink [animation:cue_2.4s_var(--ease-soft)_infinite]" />
      </motion.div>
    </section>
  );
}
