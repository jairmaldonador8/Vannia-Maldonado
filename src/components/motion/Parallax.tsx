"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; distance?: number };

/** Scroll-linked vertical drift (transform only). Flat when the user prefers reduced motion. Callers should clip overflow. */
export function Parallax({ children, className, distance = 60 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const reduce = useReducedMotion();
  const d = reduce ? 0 : distance;
  const y = useTransform(scrollYProgress, [0, 1], [d, -d]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
