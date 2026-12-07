import type { Metadata } from "next";
import { content } from "@/content";
import { whatsappLink } from "@/lib/client/site";

export const metadata: Metadata = {
  title: "Sin conexión",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-mocha-deep">Sin conexión</p>
      <h1 className="font-display mt-4 text-4xl italic text-ink sm:text-5xl">Parece que estás sin internet</h1>
      <p className="mt-5 text-ink-soft">
        No pudimos cargar esta página. Revisa tu conexión e inténtalo de nuevo. Si necesitas a la Dra. Vannia con
        urgencia, también puedes llamar al{" "}
        <a className="underline underline-offset-4" href={`tel:${content.doctor.phoneE164}`}>
          {content.doctor.phoneDisplay}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload is intended to retry the network */}
        <a className="btn btn-primary" href="/">
          Reintentar
        </a>
        <a className="btn btn-ghost" href={whatsappLink()}>
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}
