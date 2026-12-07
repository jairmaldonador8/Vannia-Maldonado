import type { Metadata } from "next";
import Link from "next/link";
import { Technique } from "@/components/home/Technique";
import { ServicesList } from "@/components/home/ServicesList";
import { Journey } from "@/components/home/Journey";
import { Faq } from "@/components/home/Faq";
import { FaqJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Más información",
  description: "La técnica de rinoplastia ultrasónica, los servicios de la Dra. Vannia Maldonado y respuestas a las preguntas frecuentes.",
  alternates: { canonical: "/mas-informacion" },
};

export default function MasInformacionPage() {
  return (
    <>
      <header className="wrap pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <p className="t-cap text-mocha-deep">Más información</p>
        <h1 className="t-h1 mt-5 max-w-4xl">Lo que conviene saber <span className="t-em">antes de tu consulta.</span></h1>
      </header>
      <Technique />
      <ServicesList />
      <Journey />
      <Faq />
      <section className="border-t border-line py-16">
        <div className="wrap flex flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <p>Tus datos se tratan conforme a nuestro aviso de privacidad.</p>
          <Link href="/aviso-de-privacidad" className="t-cap link-underline text-ink">Aviso de privacidad →</Link>
        </div>
      </section>
      <FaqJsonLd />
    </>
  );
}
