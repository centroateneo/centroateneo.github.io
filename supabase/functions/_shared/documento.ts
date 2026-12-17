// Normalización de documentos de identidad. Compartido por el sitio y las Edge Functions.

export type TipoDoc = "DNI" | "CE";

export function normalizarDocumento(
  tipo: TipoDoc,
  entrada: string,
): { ok: true; num: string } | { ok: false } {
  if (tipo === "DNI") {
    const num = entrada.replace(/[\s.\-]/g, "");
    return /^\d{8}$/.test(num) ? { ok: true, num } : { ok: false };
  }
  const num = entrada.toUpperCase().replace(/[\s.\-]/g, "");
  return /^[A-Z0-9]{9,12}$/.test(num) ? { ok: true, num } : { ok: false };
}

export function ocultarDocumento(num: string): string {
  return "****" + num.slice(-4);
}
