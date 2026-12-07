import type { Metadata } from "next";
import { InstallPanel } from "@/components/pwa/InstallPanel";

// Private helper for the doctor: unlinked, not indexed, not in the sitemap.
export const metadata: Metadata = {
  title: "Instalar app",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: undefined },
};

export default function InstalarPage() {
  return (
    <section className="wrap pb-24 pt-[calc(var(--header-h)+4rem)] lg:pt-[calc(var(--header-h)+6rem)]">
      <p className="t-cap text-mocha-deep">Uso privado</p>
      <h1 className="t-h1 mt-5">Instalar la app</h1>
      <p className="t-lead mt-6">Añade el sitio a la pantalla de inicio de tu teléfono para abrirlo como una app.</p>
      <div className="mt-14 max-w-2xl">
        <InstallPanel />
      </div>
    </section>
  );
}
