import { content } from "@/content";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = content.doctor.name;

export const THEME = { bone: "#FAF7F2", ink: "#3D332A", peach: "#ECCEAB", mochaDeep: "#6E5D43" } as const;

export function whatsappLink(text = content.booking.whatsappText ?? "Hola Dra. Vannia, me gustaría agendar una valoración."): string {
  return `https://wa.me/${content.doctor.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function caseHref(slug: string): string {
  return `/casos/${slug}`;
}

/** Splits a "*emphasis*" marked headline into plain/emphasis parts. */
export function splitEmphasis(text: string): { text: string; em: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((p) => (p.startsWith("*") ? { text: p.slice(1, -1), em: true } : { text: p, em: false }));
}
