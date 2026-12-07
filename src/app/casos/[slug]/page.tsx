import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { aspectClass } from "@/components/cases/CaseCard";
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
      <header className="wrap pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+5rem)]">
        <nav aria-label="Migas de pan" className="text-sm text-ink-soft">
          <Link href="/casos" className="link-underline hover:text-ink">← Casos</Link>
        </nav>
        <p className="t-eyebrow mt-8">
          Caso <span className="t-num">{String(index + 1).padStart(2, "0")}</span> · {study.procedure}
        </p>
        <h1 className="t-display mt-5 max-w-5xl" style={{ fontSize: "clamp(2.75rem, 7vw, 6.5rem)" }}>
          <WordsReveal text={study.title} immediate delay={0.1} />
        </h1>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Etiquetas">
          {study.tags.map((t) => (
            <li key={t} className="rounded-full border border-line bg-cream px-4 py-1.5 text-sm text-ink-soft">{t}</li>
          ))}
        </ul>
      </header>

      <div className="wrap mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            {media.map((m, i) => (
              <figure key={m.src} className={`relative overflow-hidden rounded-[1.75rem] bg-paper shadow-[var(--shadow-lift)] ${i === 0 ? aspectClass(study) : "aspect-[4/5]"}`}>
                <Image src={m.src} alt={m.alt} fill priority={i === 0} sizes="(min-width:1024px) 48vw, 94vw" className="object-cover object-top" />
              </figure>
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
                  <h2 className="t-eyebrow">{s.label}</h2>
                  <p className="mt-3 font-display text-[1.45rem] leading-[1.4] text-ink" style={{ fontVariationSettings: '"opsz" 30' }}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          {study.quote && (
            <Reveal className="mt-16">
              <blockquote className="rounded-[1.75rem] bg-peach-light p-8 font-display text-[1.6rem] italic leading-snug">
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
                className="mt-6 w-full rounded-[1.75rem] bg-ink"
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
          <div className="rounded-[2.5rem] bg-ink px-8 py-16 text-center text-bone sm:px-16 lg:py-24">
            <p className="t-eyebrow !text-peach">Tu historia también cuenta</p>
            <h2 id="cta-caso" className="t-h1 mx-auto mt-5 max-w-3xl !text-bone">¿Hablamos de <span className="t-em !text-peach">tu caso?</span></h2>
            <p className="mx-auto mt-6 max-w-xl text-bone/75">La primera valoración es una conversación, sin compromiso. Vemos tu rostro y planeamos juntas.</p>
            <Link href="/agendar" className="btn mt-10 !bg-peach !text-ink hover:!bg-peach-light">Agendar valoración <span aria-hidden="true">→</span></Link>
          </div>
          <nav aria-label="Otros casos" className="mt-16 grid gap-6 sm:grid-cols-2">
            {[{ s: prev, dir: "← Anterior" }, { s: next, dir: "Siguiente →" }].map(({ s, dir }, i) => (
              <Link key={dir} href={caseHref(s.slug)} className={`group block rounded-[1.5rem] border border-line p-6 transition-colors hover:bg-cream ${i === 1 ? "sm:text-right" : ""}`}>
                <span className="t-eyebrow">{dir}</span>
                <span className="t-h3 mt-2 block">{s.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </article>
  );
}
