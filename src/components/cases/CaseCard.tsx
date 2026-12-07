import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { caseHref } from "@/lib/client/site";

export function aspectClass(c: CaseStudy): string {
  const { width = 1, height = 1 } = c.composite ?? {};
  return height / width > 1.1 ? "aspect-[4/5]" : "aspect-square";
}

type Props = { study: CaseStudy; index: number; priority?: boolean; sizes?: string; className?: string };

/** Product-grid style: bare image, centred small-caps caption. */
export function CaseCard({ study, index, priority, sizes = "(min-width:1024px) 33vw, 100vw", className = "" }: Props) {
  const img = study.composite ?? study.after ?? study.before;
  return (
    <article className={`group ${className}`}>
      <Link href={caseHref(study.slug)} className="block focus-visible:outline-offset-8">
        <div className="relative aspect-square overflow-hidden bg-paper">
          {img && (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="mt-5 text-center">
          <p className="t-cap">
            Caso <span className="t-num">{String(index + 1).padStart(2, "0")}</span>
            {study.video && <span className="text-mocha-deep"> · Video</span>}
          </p>
          <p className="mt-1.5 text-[0.8125rem] uppercase tracking-[0.08em] text-ink-soft">{study.procedure}</p>
          <p className="t-cap mt-3 inline-block border-b border-transparent text-mocha-deep transition-colors group-hover:border-mocha-deep">Ver caso</p>
        </div>
      </Link>
    </article>
  );
}
