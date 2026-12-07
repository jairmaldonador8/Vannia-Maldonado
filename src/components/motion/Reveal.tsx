"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE } from "@/lib/client/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "section" | "p" | "span";
};

/** Small fade + rise on enter, for blocks (cards, list rows). Headings use WordsReveal; images use RevealImage. */
export function Reveal({ children, className, delay = 0, y = 12, as = "div" }: Props) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: DUR.base, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
