import { describe, expect, it } from "vitest";
import { waLink } from "@/lib/whatsapp";

describe("waLink", () => {
  it("arma el enlace con el mensaje codificado", () => {
    expect(waLink("Hola, quiero información del curso Excel Básico")).toBe(
      "https://wa.me/51950857659?text=Hola%2C%20quiero%20informaci%C3%B3n%20del%20curso%20Excel%20B%C3%A1sico",
    );
  });

  it("sin mensaje devuelve el enlace directo", () => {
    expect(waLink()).toBe("https://wa.me/51950857659");
  });
});
