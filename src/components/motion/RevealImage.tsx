"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { DUR, EASE } from "@/lib/client/motion";

export { EASE };

type Props = { children: ReactNode; className?: string; delay?: number; eager?: boolean };

/**
 * Curtain reveal: the frame opens bottom-up while the image settles from a slight zoom.
 * clip-path + transform only. Reduced motion: MotionConfig drops the transform; the clip is
 * neutralised in CSS (.reveal-clip).
 */
export function RevealImage({ children, className = "", delay = 0, eager }: Props) {
  // Above the fold: pure CSS so it plays on first paint, before hydration.
  if (eager) {
    return (
      <div className={`reveal-clip curtain overflow-hidden ${className}`} style={{ ["--d" as string]: `${delay}s` }}>
        <div className="curtain-inner absolute inset-0">{children}</div>
      </div>
    );
  }
  return (
    <motion.div
      className={`reveal-clip overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DUR.slow, delay, ease: EASE }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: DUR.slow, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
