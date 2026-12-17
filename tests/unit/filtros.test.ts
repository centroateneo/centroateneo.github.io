import { describe, expect, it } from "vitest";
import { getCursos } from "@/lib/catalogo";
import { filtrarCursos } from "@/lib/filtros";
import { limpiarMarcas } from "@/lib/texto";

const todos = getCursos();

describe("filtrarCursos", () => {
  it("busca sin tildes ni mayúsculas", () => {
    const r = filtrarCursos(todos, { q: "excavacion" });
    expect(r.map((c) => c.titulo)).toContain("Supervisión de Trabajos en Excavaciones");
  });

  it("combina categoría y nivel", () => {
    expect(filtrarCursos(todos, { siglas: ["DEV"], nivel: ["básico"] })).toHaveLength(4);
  });

  it("filtra solo gratuitos", () => {
    expect(filtrarCursos(todos, { gratis: true }).map((c) => c.slug)).toEqual(["autocad-moderno-con-ia"]);
  });

  it("filtra por horas máximas", () => {
    const r = filtrarCursos(todos, { horasMax: 8 });
    expect(r.length).toBeGreaterThan(0);
    for (const c of r) expect(c.horas).toBeLessThanOrEqual(8);
  });

  it("sin filtros devuelve todo", () => {
    expect(filtrarCursos(todos, {})).toHaveLength(120);
  });

  it("busca también en las clases", () => {
    expect(filtrarCursos(todos, { q: "bump test" }).map((c) => c.slug)).toContain(
      "uso-de-detector-multigases",
    );
  });
});

describe("limpiarMarcas", () => {
  it("quita las marcas de revisión", () => {
    expect(limpiarMarcas("Según la norma [VERIFICAR] vigente.")).toBe("Según la norma vigente.");
    expect(limpiarMarcas("Ley 30222 [VERIFICAR número y vigencia], y más")).toBe("Ley 30222, y más");
  });
});
