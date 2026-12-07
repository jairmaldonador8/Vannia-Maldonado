import type { MetadataRoute } from "next";
import { THEME } from "@/lib/client/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dra. Vannia Maldonado — Otorrinolaringóloga",
    short_name: "Dra. Vannia",
    description: "Otorrinolaringología y rinoplastia ultrasónica en Mérida, Yucatán.",
    lang: "es-MX",
    dir: "ltr",
    id: "/",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    background_color: THEME.bone,
    theme_color: THEME.bone,
    categories: ["health", "medical"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Agendar cita",
        short_name: "Agendar",
        url: "/agendar",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Casos",
        url: "/casos",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
