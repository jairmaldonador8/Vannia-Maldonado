"use client";

import { motion } from "motion/react";
import { splitEmphasis } from "@/lib/client/site";

type Props = {
  text: string; // may contain one *emphasis* segment
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate on mount (hero) instead of when scrolled into view */
  immediate?: boolean;
};

/**
 * Headline that slides words up from behind a mask (transform only, no opacity; the hero variant starts partly revealed so SSR text is readable,
 * so the text stays in the DOM and is never faded). Italic emphasis segments get .t-em.
 * Full text is exposed once via an sr-only span; the animated words are aria-hidden.
 */
export function WordsReveal({ text, className, delay = 0, stagger = 0.07, immediate = false }: Props) {
  const parts = splitEmphasis(text);
  let i = 0;
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <span className={className} style={{ display: "block" }}>
    <span className="sr-only">{parts.map((p) => p.text).join("")}</span>
    <motion.span
      aria-hidden="true"
      style={{ display: "block" }}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {parts.map((part) =>
        part.text.split(/(\s+)/).map((tok) => {
          if (/^\s+$/.test(tok)) return " ";
          if (!tok) return null;
          const key = i++;
          return (
            <span
              key={key}
              className="inline-block overflow-hidden align-bottom"
              style={{ paddingBottom: "0.14em", marginBottom: "-0.14em" }}
            >
              <motion.span
                className={`inline-block ${part.em ? "t-em" : ""}`}
                variants={{ hidden: { y: immediate ? "32%" : "115%" }, show: { y: "0%" } }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              >
                {tok}
              </motion.span>
            </span>
          );
        }),
      )}
    </motion.span>
    </span>
  );
}
