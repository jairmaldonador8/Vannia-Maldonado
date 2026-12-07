import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { content } from "@/content";
import { SITE_URL, THEME } from "@/lib/client/site";
import { Providers } from "@/components/motion/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { PhysicianJsonLd } from "@/components/seo/JsonLd";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: content.seo.title, template: "%s | Dra. Vannia Maldonado" },
  description: content.seo.description,
  keywords: content.seo.keywords,
  applicationName: "Dra. Vannia",
  authors: [{ name: content.doctor.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: content.doctor.name,
    title: content.seo.title,
    description: content.seo.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: content.seo.title, description: content.seo.description },
  appleWebApp: { capable: true, title: "Dra. Vannia", statusBarStyle: "default" },
  icons: { icon: "/favicon.svg", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: THEME.bone,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <noscript>
          <style>{`.words-in,.about-img{transform:none!important}.about-clip,.reveal-clip{clip-path:none!important}.journey-pinned{display:none!important}.journey-static{display:block!important}.journey-line{transform:none!important}`}</style>
        </noscript>
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <Providers>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
        <ServiceWorkerRegister />
        <PhysicianJsonLd />
      </body>
    </html>
  );
}
