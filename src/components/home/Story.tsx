"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

const pad = (n: number) => String(n).padStart(2, "0");

export function Story() {
  const { story } = content;
  const [active, setActive] = useState(0);
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const current = story.chapters[active];

  return (
    <section id="historia" aria-labelledby="historia-title" className="section bg-cream">
      <div className="wrap">
        <div className="max-w-4xl">
          <Reveal>
            <p className="t-eyebrow">Conócela</p>
          </Reveal>
          <h2 id="historia-title" className="t-h1 mt-5">
            <WordsReveal text={story.intro} />
          </h2>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          {/* pinned panel (desktop) */}
          <div aria-hidden="true" className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)] flex h-[calc(100svh-var(--header-h)-4rem)] flex-col justify-between overflow-hidden rounded-[2rem] border border-line bg-bone p-10">
              <div className="absolute -right-24 -top-24 size-80 rounded-full bg-peach-light" />
              <div className="relative flex items-baseline justify-between text-sm text-mocha-deep">
                <span className="t-eyebrow">{current.kicker}</span>
                <span className="t-num font-display text-lg">
                  {pad(active + 1)}<span className="text-muted"> / {pad(story.chapters.length)}</span>
                </span>
              </div>
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.id}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="t-em font-display text-[clamp(4rem,8vw,8rem)] leading-[0.9] tracking-[-0.04em]"
                  >
                    {current.year}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="relative h-px bg-line">
                <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-mocha-deep" style={{ scaleX: progress }} />
              </div>
            </div>
          </div>

          {/* chapters */}
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div aria-hidden="true" className="absolute bottom-0 left-[0.4rem] top-0 w-px bg-line lg:hidden">
              <motion.div className="h-full w-full origin-top bg-mocha-deep" style={{ scaleY: progress }} />
            </div>
            <ol ref={track} className="relative">
              {story.chapters.map((c, i) => (
                <motion.li
                  key={c.id}
                  onViewportEnter={() => setActive(i)}
                  viewport={{ margin: "-42% 0px -42% 0px" }}
                  className="relative flex min-h-[60svh] flex-col justify-center py-10 pl-9 lg:min-h-[78svh] lg:pl-0"
                >
                  <span aria-hidden="true" className="absolute left-0 top-1/2 size-[0.9rem] -translate-y-1/2 rounded-full border border-mocha-deep bg-bone lg:hidden" />
                  <Reveal>
                    <p className="t-eyebrow">
                      {c.kicker}
                      {c.year && <span className="text-ink-soft"> · {c.year}</span>}
                    </p>
                    <h3 className="t-h2 mt-4">{c.title}</h3>
                    <p className="t-body mt-5 text-[1.0625rem] leading-[1.75]">{c.body}</p>
                    {c.image && (
                      <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
                      </div>
                    )}
                  </Reveal>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
