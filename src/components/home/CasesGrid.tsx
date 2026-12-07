"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { content } from "@/content";
import { CaseCard } from "@/components/cases/CaseCard";
import { Parallax } from "@/components/motion/Parallax";
import { useMedia } from "@/lib/client/useMedia";

const pad = (n: number) => String(n).padStart(2, "0");

export function CasesGrid() {
  const { cases } = content;
  const [active, setActive] = useState(0);
  const desktop = useMedia("(min-width: 1024px)");
  const total = cases.items.length;
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(items.indexOf(e.target))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="casos" aria-labelledby="casos-title" className="pb-[var(--section-y)]">
      <div className="mx-auto max-w-[120rem] px-5 pt-[var(--section-y)] sm:px-8">
        <p className="mb-[var(--section-y)] max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">{cases.intro}</p>
      </div>

      <div>
        {/* pinned heading + live counter: only sticky while the grid is on screen */}
        <div className="sticky top-[var(--header-h)] z-20 border-y border-line bg-white">
          <div className="mx-auto flex max-w-[120rem] items-baseline justify-between px-5 py-4 sm:px-8">
            <h2 id="casos-title" className="t-cap text-ink">Casos de éxito</h2>
            <p className="t-cap t-num text-mocha-deep" aria-live="off">
              {pad(active + 1)} / {pad(total)}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-[120rem] px-5 pt-14 sm:px-8">
        <ul ref={listRef} className="grid grid-cols-1 gap-x-3 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {cases.items.map((s, i) => (
            <li key={s.slug}>
              <Parallax distance={desktop && i % 3 === 1 ? 36 : 0}>
                <CaseCard
                  study={s}
                  index={i}
                  total={total}
                  delay={(i % 3) * 0.12}
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                />
              </Parallax>
            </li>
          ))}
        </ul>
        <div className="mt-20 flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-ink-soft">
            Imágenes de pacientes reales, publicadas con su autorización. Los resultados varían según cada persona.
          </p>
          <Link href="/casos" className="t-cap link-underline">Ver todos los casos →</Link>
        </div>
        </div>
      </div>
    </section>
  );
}
