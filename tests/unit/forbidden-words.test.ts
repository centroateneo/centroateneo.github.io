import { describe, expect, it } from "vitest";
import { findForbiddenWords } from "../../scripts/check-forbidden-words";

describe("findForbiddenWords", () => {
  it("detecta 'instituto'", () => {
    expect(findForbiddenWords("<p>Nuestro instituto</p>")).toContain("instituto");
  });

  it("acepta el lenguaje permitido", () => {
    expect(findForbiddenWords("<p>Certificado de aprobación</p>")).toEqual([]);
  });

  it("ignora mayúsculas y tildes", () => {
    expect(findForbiddenWords("<h2>Diplomado Oficial</h2>")).toContain("diplomado oficial");
    expect(findForbiddenWords("<p>30 créditos</p>")).toContain("creditos");
    expect(findForbiddenWords("<p>30 creditos</p>")).toContain("creditos");
  });

  it("no marca términos técnicos legítimos", () => {
    expect(findForbiddenWords("<p>Licencias de Edificación</p>")).toEqual([]);
    expect(findForbiddenWords("<p>grado de compactación</p>")).toEqual([]);
    expect(
      findForbiddenWords("<p>Instituto Nacional de Estadística e Informática</p>"),
    ).toEqual([]);
  });

  it("no busca dentro de etiquetas ni atributos", () => {
    expect(findForbiddenWords('<a class="universidad" href="/x">Inicio</a>')).toEqual([]);
  });

  it("detecta frases engañosas", () => {
    expect(findForbiddenWords("<p>Válido ante MINEDU</p>")).toContain("valido ante minedu");
    expect(findForbiddenWords("<p>obtén tu título profesional</p>")).toContain("titulo profesional");
  });
});
