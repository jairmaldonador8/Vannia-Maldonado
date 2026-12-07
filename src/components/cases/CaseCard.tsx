"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { CaseStudy } from "@/content/types";
import { caseHref } from "@/lib/client/site";
import { RevealImage } from "@/components/motion/RevealImage";
import { DUR, EASE } from "@/lib/client/motion";

type Props = {
  study: CaseStudy;
  index: number;
  total: number;
  /** stagger within a row */
  delay?: number;
  priority?: boolean;
  sizes?: string;
  eager?: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Product-grid style: bare image revealed by a curtain, centred small-caps caption rising in after it. */
export function CaseCard({ study, index, total, delay = 0, priority, sizes = "(min-width:1024px) 33vw, 100vw", eager }: Props) {
  const img = study.composite ?? study.after ?? study.before;
  return (
    <article className="group">
      <Link href={caseHref(study.slug)} className="block focus-visible:outline-offset-8">
        <RevealImage delay={delay} eager={eager} className="relative aspect-square bg-paper">
          {img && (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
            />
          )}
        </RevealImage>
        <motion.div
          className="mt-5 text-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: DUR.base, delay: delay + 0.45, ease: EASE }}
        >
          <p className="t-cap t-num">
            {pad(index + 1)} / {pad(total)}
            {study.video && <span className="text-mocha-deep"> · Video</span>}
          </p>
          <p className="mt-2 text-[0.8125rem] uppercase tracking-[0.08em] text-ink-soft">{study.procedure}</p>
          <p className="t-cap link-underline mt-3 inline-block text-mocha-deep group-hover:[background-size:100%_1px]">Ver caso</p>
        </motion.div>
      </Link>
    </article>
  );
}
