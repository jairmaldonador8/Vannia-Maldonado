"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

export function Story() {
  const { story } = content;
  const [active, setActive] = useState(0);
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const current = story.chapters[active];

  return (
    <section id="historia" aria-labelledby="historia-title" className="section border-t border-line">
      <div className="wrap">
        <Reveal><p className="t-cap text-mocha-deep">Mi historia</p></Reveal>
        <h2 id="historia-title" className="t-h1 mt-5 max-w-4xl">{story.intro}</h2>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+3rem)] flex h-[calc(100svh-var(--header-h)-6rem)] flex-col justify-between border-l border-line pl-8">
              <p className="t-cap t-num">{pad(active + 1)} / {pad(story.chapters.length)}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(3.5rem,7vw,7rem)] font-light italic leading-[0.95] tracking-[-0.04em] text-mocha-deep"
                >
                  {current.year ?? current.kicker}
                </motion.p>
              </AnimatePresence>
              <div className="relative h-px bg-line">
                <motion.div className="absolute inset-0 origin-left bg-ink" style={{ scaleX: progress }} />
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <ol ref={track}>
              {story.chapters.map((c, i) => (
                <motion.li
                  key={c.id}
                  onViewportEnter={() => setActive(i)}
                  viewport={{ margin: "-42% 0px -42% 0px" }}
                  className="flex min-h-[55svh] flex-col justify-center border-t border-line py-10 first:border-t-0 lg:min-h-[75svh]"
                >
                  <Reveal>
                    <p className="t-cap text-mocha-deep">
                      {c.kicker}
                      {c.year && <span className="text-ink-soft"> · {c.year}</span>}
                    </p>
                    <h3 className="t-h2 mt-4">{c.title}</h3>
                    <p className="t-body mt-5 text-[1.0625rem] leading-[1.75]">{c.body}</p>
                    {c.image && (
                      <div className="relative mt-8 aspect-[4/3] overflow-hidden">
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
