import { describe, expect, it } from "vitest";
import { getCursos, getCurso, type Curso } from "@/lib/catalogo";
import { findForbiddenWords } from "../../scripts/check-forbidden-words";

const INFINITIVO = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+(ar|er|ir)(l[oa]s?|se|les?)?\b/;

function todoElTexto(c: Curso): string {
  return [
    c.titulo, c.resumen, c.descripcion, c.dirigido_a, ...c.requisitos, ...c.objetivos,
    ...c.faqs.flatMap((f) => [f.pregunta, f.respuesta]),
  ].join("\n");
}

describe.each(getCursos().map((c) => [c.slug, c] as const))("contenido de %s", (_slug, c) => {
  it("tiene resumen de 120 a 200 caracteres", () => {
    expect(c.resumen.length).toBeGreaterThanOrEqual(120);
    expect(c.resumen.length).toBeLessThanOrEqual(200);
  });

  it("tiene descripción de 2 a 3 párrafos y al menos 400 caracteres", () => {
    const parrafos = c.descripcion.split(/\n\s*\n/).filter((p) => p.trim());
    expect(parrafos.length).toBeGreaterThanOrEqual(2);
    expect(parrafos.length).toBeLessThanOrEqual(3);
    expect(c.descripcion.length).toBeGreaterThanOrEqual(400);
  });

  it("dice a quién va dirigido", () => {
    expect(c.dirigido_a.length).toBeGreaterThanOrEqual(60);
  });

  it("tiene de 1 a 4 requisitos", () => {
    expect(c.requisitos.length).toBeGreaterThanOrEqual(1);
    expect(c.requisitos.length).toBeLessThanOrEqual(4);
  });

  it("tiene de 3 a 6 objetivos en infinitivo", () => {
    expect(c.objetivos.length).toBeGreaterThanOrEqual(3);
    expect(c.objetivos.length).toBeLessThanOrEqual(6);
    for (const o of c.objetivos) expect(o).toMatch(INFINITIVO);
  });

  it("cada clase tiene tipo y duración de 10 a 45 min", () => {
    for (const cl of c.clases) {
      expect(cl.duracion_min).toBeGreaterThanOrEqual(10);
      expect(cl.duracion_min).toBeLessThanOrEqual(45);
    }
  });

  it("tiene al menos una clase en video y una en texto", () => {
    expect(c.clases.some((cl) => cl.tipo === "video")).toBe(true);
    expect(c.clases.some((cl) => cl.tipo === "texto")).toBe(true);
  });

  it("tiene exactamente 3 preguntas frecuentes", () => {
    expect(c.faqs).toHaveLength(3);
    for (const f of c.faqs) {
      expect(f.pregunta.trim().endsWith("?")).toBe(true);
      expect(f.respuesta.length).toBeGreaterThan(20);
    }
  });

  it("no usa lenguaje prohibido", () => {
    expect(findForbiddenWords(todoElTexto(c))).toEqual([]);
  });

  it("no inventa cifras de alumnos ni docentes", () => {
    const t = todoElTexto(c);
    expect(t).not.toMatch(/\d[\d.,]*\s*(alumnos|estudiantes|egresados|ateneístas)/i);
    expect(t).not.toMatch(/\b(docente|instructor|profesor)a?:\s*[A-ZÁÉÍÓÚ]/);
  });
});

describe("curso modelo", () => {
  it("conserva los tipos y duraciones del instructivo", () => {
    const c = getCurso("uso-de-detector-multigases")!;
    expect(c.clases.map((cl) => [cl.tipo, cl.duracion_min])).toEqual([
      ["texto", 20], ["video", 15], ["video", 15], ["texto", 25], ["audio", 15], ["texto", 15],
    ]);
  });
});
