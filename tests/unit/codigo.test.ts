import { describe, expect, it } from "vitest";
import {
  ALFABETO,
  armarCodigo,
  calcularControl,
  detectarTipoEntrada,
  normalizarCodigo,
  validarCodigo,
} from "@shared/codigo";

describe("código de certificado", () => {
  it("el alfabeto no tiene caracteres ambiguos", () => {
    expect(ALFABETO).toHaveLength(32);
    expect(ALFABETO).not.toMatch(/[01OI]/);
  });

  it("arma el código con el formato AIT-AÑO-SIGLAS-CORRELATIVO-CONTROL", async () => {
    const codigo = await armarCodigo(2027, "SST", 123);
    expect(codigo).toMatch(/^AIT-2027-SST-000123-[A-HJ-NP-Z2-9]{2}$/);
  });

  it("el control es estable", async () => {
    expect(await calcularControl("AIT-2027-SST-000123")).toBe(
      await calcularControl("AIT-2027-SST-000123"),
    );
    expect(await armarCodigo(2027, "SST", 123)).toBe(await armarCodigo(2027, "SST", 123));
  });

  it("acepta un código válido escrito en minúsculas y con espacios", async () => {
    const codigo = await armarCodigo(2027, "SST", 123);
    const r = await validarCodigo(`  ${codigo.toLowerCase().replace(/-/g, " - ")} `);
    expect(r).toEqual({ ok: true, codigo });
  });

  it("detecta un correlativo alterado por el control", async () => {
    const codigo = await armarCodigo(2027, "SST", 123);
    const alterado = codigo.replace("000123", "000124");
    expect(await validarCodigo(alterado)).toEqual({ ok: false, motivo: "control" });
  });

  it("corrige O e I en el correlativo", () => {
    expect(normalizarCodigo("ait-2027-sst-OOO12I-xx")).toBe("AIT-2027-SST-000121-XX");
  });

  it("rechaza lo que no tiene formato de código", async () => {
    expect(await validarCodigo("ABC")).toEqual({ ok: false, motivo: "formato" });
    expect(await validarCodigo("AIT-2027-XYZ-000123-AB")).toEqual({ ok: false, motivo: "formato" });
  });

  it("detecta si la entrada es documento o código", () => {
    expect(detectarTipoEntrada(" ait-2027-sst-000123-k7")).toBe("codigo");
    expect(detectarTipoEntrada("12345678")).toBe("documento");
  });
});
