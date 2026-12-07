"use client";

import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, type MutableRefObject, type ReactNode } from "react";

const LenisContext = createContext<MutableRefObject<Lenis | null> | null>(null);

/** Ref to the live Lenis instance (null when reduced motion is on). */
export function useLenisRef() {
  return useContext(LenisContext);
}

/**
 * Global motion setup.
 * - MotionConfig reducedMotion="user": motion drops transform/layout animations
 *   for visitors who prefer reduced motion (opacity changes stay).
 * - Lenis smooth scroll runs only when the user has NOT asked for reduced motion
 *   and reacts live if the preference changes.
 */
export function Providers({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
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
      lenisRef.current = lenis;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };
    const sync = () => (mq.matches ? stop() : start());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisRef}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
