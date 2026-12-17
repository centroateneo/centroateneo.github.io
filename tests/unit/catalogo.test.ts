import { describe, expect, it } from "vitest";
import json from "../../data/catalogo.json";
import {
  CatalogoSchema,
  contarCursos,
  getCategorias,
  getCurso,
  getCursos,
} from "@/lib/catalogo";

describe("catálogo", () => {
  it("cumple el esquema", () => {
    expect(() => CatalogoSchema.parse(json)).not.toThrow();
  });

  it("tiene las 9 categorías en orden", () => {
    expect(getCategorias().map((c) => c.siglas)).toEqual([
      "SST", "AMB", "CIV", "CON", "ARQ", "OFI", "DEV", "DIS", "GPP",
    ]);
  });

  it("tiene los conteos del instructivo (120 en total)", () => {
    const conteos = getCategorias().map((c) => contarCursos(c.siglas));
    expect(conteos).toEqual([18, 12, 14, 16, 12, 12, 12, 12, 12]);
    expect(getCursos()).toHaveLength(120);
  });

  it("tiene slugs únicos y bien formados", () => {
    const slugs = getCursos().map((c) => c.slug);
    expect(new Set(slugs).size).toBe(120);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("cada curso tiene entre 5 y 7 clases", () => {
    for (const c of getCursos()) {
      expect(c.clases.length, c.slug).toBeGreaterThanOrEqual(5);
      expect(c.clases.length, c.slug).toBeLessThanOrEqual(7);
    }
  });

  it("AutoCAD es gratuito con certificado de S/ 100", () => {
    const c = getCurso("autocad-moderno-con-ia");
    expect(c?.gratuito).toBe(true);
    expect(c?.precio_curso).toBe(0);
    expect(c?.precio_certificado).toBe(100);
  });

  it("los demás cuestan S/ 150 y certificado S/ 100", () => {
    for (const c of getCursos().filter((c) => c.slug !== "autocad-moderno-con-ia")) {
      expect([c.gratuito, c.precio_curso, c.precio_certificado], c.slug).toEqual([false, 150, 100]);
    }
  });

  it("el curso modelo tiene 6 clases", () => {
    expect(getCurso("uso-de-detector-multigases")?.clases).toHaveLength(6);
  });

  it("los títulos no arrastran notas del instructivo", () => {
    for (const c of getCursos()) {
      expect(c.titulo).not.toMatch(/\*|curso gratuito|curso modelo/i);
      for (const cl of c.clases) expect(cl.titulo).not.toMatch(/\*|curso modelo|^\d+\./);
    }
  });
});
