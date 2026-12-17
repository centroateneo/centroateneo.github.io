import { describe, expect, it } from "vitest";
import { getCurso } from "@/lib/catalogo";
import { courseJsonLd } from "@/lib/seo";

describe("courseJsonLd", () => {
  const ld = courseJsonLd(getCurso("uso-de-detector-multigases")!) as Record<string, Record<string, unknown> & string>;

  it("es un Course de schema.org en español del Perú", () => {
    expect(ld["@context"]).toBe("https://schema.org");
    expect(ld["@type"]).toBe("Course");
    expect(ld.inLanguage).toBe("es-PE");
    expect(ld.name).toBe("Uso de Detector Multigases");
  });

  it("declara al Ateneo como proveedor", () => {
    expect(ld.provider.name).toBe("Ateneo de Ingeniería y Tecnología");
    expect(ld.provider.url).toBe("https://centroateneo.github.io");
  });

  it("incluye la oferta en soles", () => {
    expect(ld.offers.price).toBe(150);
    expect(ld.offers.priceCurrency).toBe("PEN");
  });

  it("es virtual", () => {
    expect(ld.hasCourseInstance.courseMode).toBe("online");
  });

  it("no expone marcas de revisión", () => {
    const ley = courseJsonLd(getCurso("trabajos-en-altura")!);
    expect(JSON.stringify(ley)).not.toContain("[VERIFICAR");
  });
});
