import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/content";
import { Story } from "@/components/home/Story";
import { PortraitMedia } from "@/components/home/PortraitMedia";
import { PullQuote } from "@/components/home/PullQuote";
import { Reveal } from "@/components/motion/Reveal";
import { BOOK_HREF } from "@/components/layout/nav";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "Conoce a la Dra. Vannia Maldonado: formación, trayectoria y cómo atiende a sus pacientes en Mérida, Yucatán.",
  alternates: { canonical: "/sobre-mi" },
};

export default function SobreMiPage() {
  const { doctor } = content;
  return (
    <>
      <section aria-labelledby="sobre-title" className="wrap pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper">
              <PortraitMedia priority sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <p className="t-cap text-mocha-deep">Sobre mí</p>
            <h1 id="sobre-title" className="t-h1 mt-5">{doctor.name}</h1>
            <p className="t-lead mt-8">{doctor.shortBio}</p>
            <h2 className="t-cap mt-14 text-mocha-deep">Formación y credenciales</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {doctor.credentials.map((c) => (
                <li key={c} className="py-3 text-[0.9375rem] leading-snug text-ink-soft">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section aria-label="Mi forma de trabajar" className="section border-t border-line">
        <div className="wrap grid lg:grid-cols-12"><PullQuote className="lg:col-span-8 lg:col-start-3" /></div>
      </section>
      <Story />
      <section className="border-t border-line py-24 text-center">
        <Reveal>
          <Link href={BOOK_HREF} className="btn btn-primary !rounded-none">Agendar valoración</Link>
        </Reveal>
      </section>
    </>
  );
}
