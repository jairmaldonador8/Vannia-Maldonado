// Shared content contract between the copy team (writes src/content/*.ts)
// and the frontend team (renders it). Change only by agreement.

export type ImageRef = {
  src: string; // path under /public, e.g. "/images/casos-exito/Caso 1/x.jpeg"
  alt: string; // descriptive Spanish alt text
  width?: number;
  height?: number;
};

export type Doctor = {
  name: string; // "Dra. Vannia Maldonado"
  title: string; // specialty line
  credentials: string[]; // cédulas, certifications — only real facts from legacy site
  portrait: ImageRef;
  /** Optional looping portrait video (drop the file in /public/video). Poster should be the portrait photo. */
  portraitVideo?: { src: string; poster: string };
  /** Optional handwritten signature (SVG/PNG, dark ink on transparent). Falls back to the typeset name. */
  signature?: ImageRef;
  /** Her own line, shown as a pull-quote. */
  quote?: string;
  shortBio: string;
  phoneDisplay: string;
  phoneE164: string; // "+529999915653"
  whatsappNumber: string; // digits only, for wa.me
  address: string;
  city: string;
  mapsUrl?: string;
  socials: { label: string; url: string }[];
};

export type Hero = {
  eyebrow: string;
  headline: string; // may contain one *emphasis* segment wrapped in asterisks
  subhead: string;
  primaryCta: string; // -> #agendar
  secondaryCta: string; // -> #casos
  stats: { value: string; label: string }[];
};

export type StoryChapter = {
  id: string;
  kicker: string; // "Capítulo 01"
  year?: string;
  title: string;
  body: string; // 2–4 sentences, Spanish
  image?: ImageRef;
};

export type CaseStudy = {
  slug: string;
  title: string; // e.g. "Rinoplastia ultrasónica estructural"
  patientAlias: string; // never a real name
  procedure: string;
  concern: string; // what the patient came with (the "before" story)
  approach: string; // what the doctor did and why
  outcome: string; // result + recovery narrative
  recoveryTimeline?: { label: string; detail: string }[];
  quote?: string;
  before?: ImageRef;
  after?: ImageRef;
  composite?: ImageRef; // single before/after collage image
  video?: { src: string; poster?: string };
  tags: string[];
};

export type Service = {
  id: string;
  name: string;
  summary: string;
  details: string[];
};

export type Testimonial = { name: string; text: string; procedure?: string; rating?: number };
export type Faq = { q: string; a: string };

export type JourneyStep = { label: string; text: string };
export type Journey = { eyebrow: string; title: string; intro: string; steps: JourneyStep[] };

export type SiteContent = {
  doctor: Doctor;
  hero: Hero;
  story: { intro: string; chapters: StoryChapter[] };
  cases: { intro: string; items: CaseStudy[] };
  services: Service[];
  testimonials: Testimonial[];
  faqs: Faq[];
  journey?: Journey;
  booking: { title: string; intro: string; reasons: { id: BookingReason; label: string }[]; reassurance: string[] };
  seo: { title: string; description: string; keywords: string[] };
};

export type BookingReason = "rinoplastia" | "septoplastia" | "valoracion" | "otro";
