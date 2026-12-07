import { content } from "@/content";
import { SITE_URL } from "@/lib/client/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape "<" so content can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function PhysicianJsonLd() {
  const { doctor, services } = content;
  const procedures = [content.mainService?.name, ...services.map((s) => s.name)].filter((n): n is string => Boolean(n));

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Physician", "MedicalBusiness"],
        "@id": `${SITE_URL}/#physician`,
        name: doctor.name,
        jobTitle: "Otorrinolaringóloga y Cirujana de Cabeza y Cuello",
        priceRange: "Valoración $1,200 MXN",
        paymentAccepted: "Efectivo, transferencia",
        alumniOf: { "@type": "CollegeOrUniversity", name: "Facultad de Medicina, UNAM" },
        memberOf: [
          { "@type": "Organization", name: "Sociedad Mexicana de Otorrinolaringología y Cirugía de Cabeza y Cuello" },
          { "@type": "Organization", name: "Sociedad Mexicana de Rinología y Cirugía Plástica Facial" },
        ],
        // aggregateRating omitido a propósito: las reseñas son de Doctoralia y mostrarlas como calificación propia
        // en un Physician/LocalBusiness cae en «reseñas autorreferenciales» (no elegibles para resultados enriquecidos de Google).
        description: content.seo.description,
        url: SITE_URL,
        image: `${SITE_URL}${doctor.portrait.src}`,
        telephone: doctor.phoneE164,
        medicalSpecialty: "Otolaryngologic",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Amerimed Hospitals, consultorio 401. Calle 149, Tablajes 27790 y 24540, Chichí Suárez",
          addressLocality: "Mérida",
          addressRegion: "Yucatán",
          postalCode: "97306",
          addressCountry: "MX",
        },
        areaServed: [{ "@type": "City", name: "Mérida" }, { "@type": "City", name: "Valladolid" }],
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
