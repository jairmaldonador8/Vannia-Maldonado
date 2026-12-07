import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { aspectClass } from "@/lib/client/aspect";
import { caseHref } from "@/lib/client/site";

export function generateStaticParams() {
  return content.cases.items.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/casos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = content.cases.items.find((c) => c.slug === slug);
  if (!study) return {};
  const description = `${study.concern} ${study.outcome}`.slice(0, 158);
  const img = study.composite ?? study.after;
  return {
    title: study.title,
    description,
    alternates: { canonical: caseHref(slug) },
    openGraph: {
      title: study.title,
      description,
      type: "article",
      url: caseHref(slug),
      images: img ? [{ url: img.src, alt: img.alt }] : undefined,
    },
  };
}

export default async function CasePage({ params }: PageProps<"/casos/[slug]">) {
  const { slug } = await params;
  const items = content.cases.items;
  const index = items.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = items[index];
  const prev = items[(index - 1 + items.length) % items.length];
  const next = items[(index + 1) % items.length];
  const media = [study.composite, study.before, study.after].filter((m): m is NonNullable<typeof m> => Boolean(m));
  const story = [
    { n: "01", label: "Lo que buscaba", text: study.concern },
    { n: "02", label: "Cómo lo abordamos", text: study.approach },
    { n: "03", label: "El resultado", text: study.outcome },
  ];

  return (
    <article>
      <header className="wrap pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+4rem)]">
        <nav aria-label="Migas de pan" className="text-sm text-ink-soft">
          <Link href="/casos" className="link-underline hover:text-ink">← Casos</Link>
        </nav>
        <p className="t-cap mt-8 text-mocha-deep">
          Caso <span className="t-num">{String(index + 1).padStart(2, "0")}</span> · {study.procedure}
        </p>
        <h1 className="t-h1 mt-5 max-w-5xl">
          <WordsReveal text={study.title} immediate delay={0.1} />
        </h1>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Etiquetas">
          {study.tags.map((t) => (
            <li key={t} className="border border-line px-4 py-1.5 text-[0.8125rem] text-ink-soft">{t}</li>
          ))}
        </ul>
      </header>

      <div className="wrap mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="space-y-6">
            {media.map((m, i) => (
              <RevealImage key={m.src} eager={i === 0} delay={i * 0.12} className={`relative bg-paper ${i === 0 ? aspectClass(study) : "aspect-[4/5]"}`}>
                <Image src={m.src} alt={m.alt} fill priority={i === 0} sizes="(min-width:1024px) 48vw, 94vw" className="object-cover object-top" />
              </RevealImage>
            ))}
            <p className="text-sm text-ink-soft">{study.patientAlias} · Imagen publicada con autorización de la paciente.</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pt-4">
          <ol className="space-y-14">
            {story.map((s) => (
              <Reveal as="li" key={s.n} className="grid grid-cols-[3.5rem_1fr] gap-4">
                <span aria-hidden="true" className="t-num font-display text-4xl font-light text-mocha">{s.n}</span>
                <div>
                  <h2 className="t-cap text-mocha-deep">{s.label}</h2>
                  <p className="mt-3 font-display text-[1.45rem] leading-[1.4] text-ink" style={{ fontVariationSettings: '"opsz" 30' }}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          {study.quote && (
            <Reveal className="mt-16">
              <blockquote className="border-l border-mocha p-8 font-display text-[1.6rem] font-light italic leading-snug">
                “{study.quote}”
                <footer className="mt-4 font-sans text-sm not-italic text-ink-soft">— {study.patientAlias}</footer>
              </blockquote>
            </Reveal>
          )}

          {study.recoveryTimeline && study.recoveryTimeline.length > 0 && (
            <section aria-labelledby="recuperacion" className="mt-20">
              <h2 id="recuperacion" className="t-h2">La recuperación, <span className="t-em">paso a paso.</span></h2>
              <ol className="mt-10 border-l border-line">
                {study.recoveryTimeline.map((step) => (
                  <Reveal as="li" key={step.label} className="relative pb-10 pl-8 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[0.4rem] top-2 size-3 rounded-full border border-mocha-deep bg-bone" />
                    <h3 className="font-display text-xl">{step.label}</h3>
                    <p className="t-body mt-1">{step.detail}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          {study.video && (
            <section aria-labelledby="video" className="mt-20">
              <h2 id="video" className="t-h3">Míralo en movimiento</h2>
              <video
                className="mt-6 w-full bg-ink"
                controls
                playsInline
                preload="metadata"
                poster={study.video.poster}
                aria-label={`Video del caso: ${study.title}`}
              >
                <source src={study.video.src} type="video/mp4" />
                Tu navegador no puede reproducir este video.
              </video>
            </section>
          )}
        </div>
      </div>

      <section aria-labelledby="cta-caso" className="section">
        <div className="wrap">
          <div className="border-t border-line px-8 py-16 text-center sm:px-16 lg:py-24">
            <p className="t-cap text-mocha-deep">Tu historia también cuenta</p>
            <h2 id="cta-caso" className="t-h1 mx-auto mt-5 max-w-3xl">¿Hablamos de <span className="t-em">tu caso?</span></h2>
            <p className="mx-auto mt-6 max-w-xl text-ink-soft">La primera valoración es una conversación, sin compromiso. Vemos tu rostro y planeamos juntas.</p>
            <Link href="/contacto#agendar" className="btn btn-primary mt-10 !rounded-none">Agendar valoración <span aria-hidden="true">→</span></Link>
          </div>
          <nav aria-label="Otros casos" className="mt-16 grid gap-6 sm:grid-cols-2">
            {[{ s: prev, dir: "← Anterior" }, { s: next, dir: "Siguiente →" }].map(({ s, dir }, i) => (
              <Link key={dir} href={caseHref(s.slug)} className={`group block border border-line p-6 transition-colors hover:bg-cream ${i === 1 ? "sm:text-right" : ""}`}>
                <span className="t-cap text-mocha-deep">{dir}</span>
                <span className="t-h3 mt-2 block">{s.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </article>
  );
}
