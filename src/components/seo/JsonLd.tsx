import { content } from "@/content";
import { SITE_URL } from "@/lib/client/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape "<" so content can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function PhysicianJsonLd() {
  const { doctor, services } = content;
  const nasal = services.find((s) => s.id === "nasal");
  const procedures = [...new Set([...(nasal?.details ?? []), ...services.flatMap((s) => s.details)])];

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Physician", "MedicalBusiness"],
        "@id": `${SITE_URL}/#physician`,
        name: doctor.name,
        jobTitle: "Otorrinolaringóloga",
        description: content.seo.description,
        url: SITE_URL,
        image: `${SITE_URL}${doctor.portrait.src}`,
        telephone: doctor.phoneE164,
        medicalSpecialty: "Otolaryngologic",
        address: {
          "@type": "PostalAddress",
          streetAddress: doctor.address,
          addressLocality: "Mérida",
          addressRegion: "Yucatán",
          postalCode: "97306",
          addressCountry: "MX",
        },
        areaServed: { "@type": "City", name: "Mérida" },
        sameAs: doctor.socials.map((s) => s.url),
        availableService: procedures.map((name) => ({ "@type": "MedicalProcedure", name })),
      }}
    />
  );
}

export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}
