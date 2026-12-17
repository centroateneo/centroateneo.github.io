// Código de certificado: AIT-[AÑO]-[SIGLAS]-[CORRELATIVO 6]-[CONTROL 2].
// Compartido por el sitio (Next.js) y las Edge Functions (Deno): solo Web Crypto.

export const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const SIGLAS_CODIGO = ["SST", "AMB", "CIV", "CON", "ARQ", "OFI", "DEV", "DIS", "GPP"] as const;
export type SiglasCodigo = (typeof SIGLAS_CODIGO)[number];

const FORMATO = new RegExp(
  `^AIT-(\\d{4})-(${SIGLAS_CODIGO.join("|")})-(\\d{6})-([${ALFABETO}]{2})$`,
);

export async function calcularControl(base: string): Promise<string> {
  const hash = new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(base)),
  );
  return ALFABETO[hash[0] % 32] + ALFABETO[hash[1] % 32];
}

export async function armarCodigo(
  anio: number,
  siglas: SiglasCodigo,
  correlativo: number,
): Promise<string> {
  const base = `AIT-${anio}-${siglas}-${String(correlativo).padStart(6, "0")}`;
  return `${base}-${await calcularControl(base)}`;
}

export function normalizarCodigo(entrada: string): string {
  const partes = entrada.toUpperCase().replace(/\s+/g, "").split("-").filter(Boolean);
  if (partes.length === 5) partes[3] = partes[3].replace(/O/g, "0").replace(/I/g, "1");
  return partes.join("-");
}

export async function validarCodigo(
  entrada: string,
): Promise<{ ok: true; codigo: string } | { ok: false; motivo: "formato" | "control" }> {
  const codigo = normalizarCodigo(entrada);
  if (!FORMATO.test(codigo)) return { ok: false, motivo: "formato" };
  const base = codigo.slice(0, -3);
  if ((await calcularControl(base)) !== codigo.slice(-2)) return { ok: false, motivo: "control" };
  return { ok: true, codigo };
}

export function detectarTipoEntrada(entrada: string): "documento" | "codigo" {
  return normalizarCodigo(entrada).startsWith("AIT") ? "codigo" : "documento";
}
