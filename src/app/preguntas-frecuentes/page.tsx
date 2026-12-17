import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { getFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Certificados, verificación, precios, empresas y datos personales en el Ateneo de Ingeniería y Tecnología.",
  alternates: { canonical: "/preguntas-frecuentes/" },
};

export default function FaqPage() {
  const faqs = getFaqs();
  const grupos = [...new Set(faqs.map((f) => f.grupo))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader eyebrow="Ayuda" title="Preguntas frecuentes" />
      <Container className="max-w-3xl space-y-12 py-16">
        {grupos.map((g) => (
          <section key={g}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-oro">{g}</h2>
            <Faq items={faqs.filter((f) => f.grupo === g)} />
          </section>
        ))}
      </Container>
    </>
  );
}
