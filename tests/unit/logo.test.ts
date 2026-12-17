import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const PALETA = ["#C9A54C", "#E3C77D", "#9C7A2E", "#0E0E10", "#F4EFE4", "#FFFFFF"];
const DIR = "public/brand";
const VERSIONES = ["horizontal", "vertical", "isotipo", "mono-oro", "mono-negro", "mono-blanco"];

function svgs(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? svgs(p) : p.endsWith(".svg") ? [p] : [];
  });
}

describe("logotipo", () => {
  it("existen las 6 versiones finales", () => {
    for (const v of VERSIONES) expect(statSync(join(DIR, `${v}.svg`)).isFile()).toBe(true);
  });

  for (const archivo of svgs(DIR)) {
    describe(archivo, () => {
      const svg = readFileSync(archivo, "utf8");

      it("es un SVG con viewBox", () => {
        expect(svg.trimStart().startsWith("<svg")).toBe(true);
        expect(svg).toMatch(/viewBox="[\d.\s-]+"/);
        expect(svg.trimEnd().endsWith("</svg>")).toBe(true);
      });

      it("no depende de fuentes (sin <text>)", () => {
        expect(svg).not.toMatch(/<text[\s>]/);
      });

      it("solo usa colores de la paleta", () => {
        const colores = svg.match(/#[0-9a-fA-F]{6}\b/g) ?? [];
        for (const c of colores) expect(PALETA).toContain(c.toUpperCase());
      });
    });
  }
});
