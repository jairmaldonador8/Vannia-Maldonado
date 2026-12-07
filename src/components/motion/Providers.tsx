"use client";

import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

/**
 * Global motion setup.
 * - MotionConfig reducedMotion="user": motion drops transform/layout animations
 *   for visitors who prefer reduced motion (opacity changes stay).
 * - Lenis smooth scroll runs only when the user has NOT asked for reduced motion
 *   and reacts live if the preference changes.
 */
export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let raf = 0;

    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: -72 } });
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
    const sync = () => (mq.matches ? stop() : start());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
