"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; distance?: number };

/** Scroll-linked vertical drift (transform only). Renders a plain wrapper at distance 0 or under reduced motion. */
export function Parallax({ children, className, distance = 60 }: Props) {
  const reduce = useReducedMotion();
  if (!distance || reduce) return <div className={className}>{children}</div>;
  return <ParallaxActive className={className} distance={distance}>{children}</ParallaxActive>;
}

function ParallaxActive({ children, className, distance }: Required<Pick<Props, "distance">> & Omit<Props, "distance">) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
