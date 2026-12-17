import { describe, expect, it } from "vitest";
import { normalizarDocumento, ocultarDocumento } from "@shared/documento";

describe("documentos", () => {
  it("normaliza un DNI con espacios y guiones, conservando ceros", () => {
    expect(normalizarDocumento("DNI", " 0123-4567 ")).toEqual({ ok: true, num: "01234567" });
    expect(normalizarDocumento("DNI", "01.234.567")).toEqual({ ok: true, num: "01234567" });
  });

  it("rechaza un DNI que no tiene 8 dígitos", () => {
    expect(normalizarDocumento("DNI", "1234567")).toEqual({ ok: false });
    expect(normalizarDocumento("DNI", "123456789")).toEqual({ ok: false });
    expect(normalizarDocumento("DNI", "1234567a")).toEqual({ ok: false });
  });

  it("normaliza un carné de extranjería", () => {
    expect(normalizarDocumento("CE", "001234567")).toEqual({ ok: true, num: "001234567" });
    expect(normalizarDocumento("CE", " ab 12345678 ")).toEqual({ ok: true, num: "AB12345678" });
    expect(normalizarDocumento("CE", "12345")).toEqual({ ok: false });
  });

  it("oculta el documento salvo los 4 últimos", () => {
    expect(ocultarDocumento("12345678")).toBe("****5678");
    expect(ocultarDocumento("AB12345678")).toBe("****5678");
  });
});
