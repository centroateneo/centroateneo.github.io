import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { getCurso } from "@/lib/catalogo";
import { formatPrecio } from "@/components/Price";
import { CourseArt } from "@/components/CourseArt";

describe("precio", () => {
  it("el curso gratuito dice que solo se paga el certificado", () => {
    expect(formatPrecio(getCurso("autocad-moderno-con-ia")!)).toBe("Gratis · certificado S/ 100");
  });

  it("un curso de pago muestra ambos montos", () => {
    expect(formatPrecio(getCurso("excel-basico")!)).toBe("S/ 150 · certificado S/ 100");
  });
});

describe("ilustración de curso", () => {
  it("es determinista para el mismo slug", () => {
    const a = renderToStaticMarkup(<CourseArt siglas="SST" seed="trabajos-en-altura" />);
    const b = renderToStaticMarkup(<CourseArt siglas="SST" seed="trabajos-en-altura" />);
    expect(a).toBe(b);
    expect(a).toMatch(/^<svg/);
  });

  it("cambia con el slug", () => {
    const a = renderToStaticMarkup(<CourseArt siglas="SST" seed="trabajos-en-altura" />);
    const b = renderToStaticMarkup(<CourseArt siglas="SST" seed="vigia-de-seguridad" />);
    expect(a).not.toBe(b);
  });
});
