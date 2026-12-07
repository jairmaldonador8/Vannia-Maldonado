"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { content } from "@/content";
import { DUR, EASE } from "@/lib/client/motion";

/** Her line, then her signature "written" left to right (clip reveal). Falls back to the typeset name until a signature file exists. */
export function PullQuote({ className = "" }: { className?: string }) {
  const { quote, signature, name } = content.doctor;
  if (!quote) return null;
  return (
    <figure className={className}>
      <blockquote className="t-h2 max-w-[28ch]">
        <span aria-hidden="true">«</span>{quote}<span aria-hidden="true">»</span>
      </blockquote>
      <figcaption className="mt-8">
        <motion.div
          className="reveal-clip inline-block"
          initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: DUR.slow * 1.4, delay: 0.3, ease: EASE }}
        >
          {signature ? (
            <Image src={signature.src} alt={signature.alt} width={signature.width ?? 240} height={signature.height ?? 90} className="h-16 w-auto" />
          ) : (
            <span className="t-em block py-1 pr-2 font-display text-[1.5rem] leading-tight">— {name}</span>
          )}
        </motion.div>
      </figcaption>
    </figure>
  );
}
