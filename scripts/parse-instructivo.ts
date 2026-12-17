/**
 * Extrae del instructivo las 9 categorías y los 120 cursos con sus clases.
 * Conserva los textos ya redactados si data/catalogo.json existe.
 * Uso: npx tsx scripts/parse-instructivo.ts
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ICONOS: Record<string, string> = {
  SST: "HardHat",
  AMB: "Leaf",
  CIV: "Ruler",
  CON: "Building2",
  ARQ: "DraftingCompass",
  OFI: "FileSpreadsheet",
  DEV: "Code2",
  DIS: "PenTool",
  GPP: "Landmark",
};

export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const limpiar = (s: string) => s.replace(/\*\([^)]*\)\*/g, "").replace(/\s+/g, " ").trim();

function main() {
  const md = readFileSync("docs/instructivo.md", "utf8");
  const previo = existsSync("data/catalogo.json")
    ? JSON.parse(readFileSync("data/catalogo.json", "utf8"))
    : { cursos: [] };
  const previos = new Map<string, Record<string, unknown>>(
    previo.cursos.map((c: { slug: string }) => [c.slug, c]),
  );

  const secciones = md.split(/^### /m).slice(1);
  const categorias: unknown[] = [];
  const cursos: unknown[] = [];

  for (const sec of secciones) {
    const m = sec.match(/^([A-Z]{3}) · (.+)\n/);
    if (!m) continue;
    const [, siglas, nombre] = m;
    const parrafo = sec.split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("|") && !l.startsWith(siglas)) ?? "";
    const [descripcion, publico = ""] = parrafo.split(/(?<=\.)\s+(?=Dirigida a )/);
    categorias.push({
      siglas,
      slug: siglas.toLowerCase(),
      nombre,
      descripcion,
      publico: publico.replace(/^Dirigida a /, "").replace(/\.$/, ""),
      icono: ICONOS[siglas],
      orden: categorias.length + 1,
    });

    for (const fila of sec.split("\n").filter((l) => /^\| \d+ \|/.test(l))) {
      const [, , tituloRaw, nivel, horas, clasesRaw] = fila.split("|").map((c) => c.trim());
      const titulo = limpiar(tituloRaw);
      const slug = slugify(titulo);
      const gratuito = /curso gratuito/i.test(tituloRaw);
      const clases = limpiar(clasesRaw)
        .split(" · ")
        .map((t, i) => ({ orden: i + 1, titulo: t.replace(/^\d+\.\s*/, "").trim(), tipo: "texto", duracion_min: 0 }));
      const antes = previos.get(slug) ?? {};
      const clasesAntes = (antes.clases as { tipo: string; duracion_min: number }[] | undefined) ?? [];
      cursos.push({
        slug,
        siglas,
        titulo,
        nivel: nivel.toLowerCase(),
        horas: Number(horas),
        precio_curso: gratuito ? 0 : 150,
        precio_certificado: 100,
        gratuito,
        resumen: "",
        descripcion: "",
        dirigido_a: "",
        requisitos: [],
        objetivos: [],
        faqs: [],
        estado_revision: "pendiente",
        ...antes,
        clases: clases.map((c, i) => ({ ...c, ...(clasesAntes[i] ? { tipo: clasesAntes[i].tipo, duracion_min: clasesAntes[i].duracion_min } : {}) })),
      });
    }
  }

  writeFileSync("data/catalogo.json", JSON.stringify({ categorias, cursos }, null, 2) + "\n");
  console.log(`${categorias.length} categorías, ${cursos.length} cursos`);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/parse-instructivo.ts")) main();
