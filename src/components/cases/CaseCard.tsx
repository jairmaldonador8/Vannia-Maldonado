import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { caseHref } from "@/lib/client/site";

/** Composite collages vary (1:1, 9:16). Keep square ones whole, crop tall ones to 4:5. */
export function aspectClass(c: CaseStudy): string {
  const { width = 1, height = 1 } = c.composite ?? {};
  return height / width > 1.1 ? "aspect-[4/5]" : "aspect-square";
}

type Props = {
  study: CaseStudy;
  index: number;
  tone?: "light" | "dark";
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function CaseCard({ study, index, tone = "light", priority, sizes = "(min-width:1024px) 40vw, 92vw", className = "" }: Props) {
  const dark = tone === "dark";
  const img = study.composite ?? study.after ?? study.before;
  return (
    <article className={`group relative ${className}`}>
      <Link href={caseHref(study.slug)} className="block focus-visible:outline-offset-8">
        <div className={`relative overflow-hidden rounded-[1.75rem] ${aspectClass(study)} ${dark ? "bg-black/40" : "bg-paper"}`}>
          {img && (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              priority={priority}
              className={`object-cover object-top transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04] ${aspectClass(study) === "aspect-[4/5]" ? "" : "object-center"}`}
            />
          )}
          {study.video && (
            <span className="absolute left-4 top-4 rounded-full bg-bone/90 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink">
              Con video
            </span>
          )}
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className={`t-eyebrow ${dark ? "!text-peach" : ""}`}>
              Caso <span className="t-num">{String(index + 1).padStart(2, "0")}</span> · {study.procedure}
            </p>
            <h3 className="t-h3 mt-2">{study.title}</h3>
            <p className={`mt-1.5 text-sm ${dark ? "text-bone/70" : "text-ink-soft"}`}>{study.patientAlias}</p>
          </div>
          <span
            aria-hidden="true"
            className={`mt-1 flex size-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:-rotate-45 ${
              dark ? "border-bone/30 group-hover:bg-peach group-hover:text-ink" : "border-ink/25 group-hover:bg-ink group-hover:text-bone"
            }`}
          >
            →
          </span>
        </div>
        <span className="sr-only">Ver caso completo</span>
      </Link>
    </article>
  );
}
