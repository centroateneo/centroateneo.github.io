import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** Frases prohibidas (normalizadas: minúsculas, sin tildes). */
export const PROHIBIDAS = [
  "carrera",
  "titulo profesional",
  "grado academico",
  "diplomado oficial",
  "colegiatura",
  "creditos",
  "instituto",
  "escuela superior",
  "universidad",
  "valido ante minedu",
  "reconocido por sunedu",
] as const;

/** Nombres propios permitidos que contienen una palabra prohibida. */
const PERMITIDAS = [/instituto nacional/g];

export function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function textoVisible(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ");
}

export function findForbiddenWords(html: string): string[] {
  let texto = normalizar(textoVisible(html)).replace(/\s+/g, " ");
  for (const re of PERMITIDAS) texto = texto.replace(re, " ");
  return PROHIBIDAS.filter((frase) => new RegExp(`\\b${frase}\\b`).test(texto));
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) return htmlFiles(ruta);
    return ruta.endsWith(".html") ? [ruta] : [];
  });
}

function main() {
  const out = "out";
  const hallazgos = htmlFiles(out)
    .filter((f) => !relative(out, f).split(sep).includes("admin"))
    .map((f) => ({ f, palabras: findForbiddenWords(readFileSync(f, "utf8")) }))
    .filter((h) => h.palabras.length > 0);
  for (const h of hallazgos) console.error(`${h.f}: ${h.palabras.join(", ")}`);
  if (hallazgos.length > 0) process.exit(1);
  console.log("Sin palabras prohibidas.");
}

if (process.argv[1]?.endsWith("check-forbidden-words.ts")) main();
