import type { Curso } from "./catalogo";
import { SITE_NAME, SITE_URL } from "./site";
import { limpiarMarcas } from "./texto";

export function courseJsonLd(curso: Curso): object {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: curso.titulo,
    description: limpiarMarcas(curso.resumen),
    url: `${SITE_URL}/curso/${curso.slug}/`,
    inLanguage: "es-PE",
    educationalLevel: curso.nivel,
    timeRequired: `PT${curso.horas}H`,
    teaches: curso.objetivos.map(limpiarMarcas),
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    offers: {
      "@type": "Offer",
      category: curso.gratuito ? "Free" : "Paid",
      price: curso.precio_curso,
      priceCurrency: "PEN",
    },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${curso.horas}H` },
  };
}
