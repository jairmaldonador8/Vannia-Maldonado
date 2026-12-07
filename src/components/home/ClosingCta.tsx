import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { BOOK_HREF } from "@/components/layout/nav";

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line py-28 text-center lg:py-44">
      <div className="wrap">
        <Reveal>
          <h2 id="cta-title" className="t-h1 mx-auto max-w-4xl">
            Hablemos de <span className="t-em">tu caso.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href={BOOK_HREF} className="btn btn-primary mt-12 !rounded-none">Agendar valoración</Link>
        </Reveal>
      </div>
    </section>
  );
}
