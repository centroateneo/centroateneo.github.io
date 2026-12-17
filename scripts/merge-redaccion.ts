/**
 * Fusiona data/redaccion/cat-<SIGLAS>.json en data/catalogo.json.
 * Cada archivo es un arreglo de { slug, resumen, descripcion, dirigido_a, requisitos,
 * objetivos, clases: [{ orden, tipo, duracion_min }], faqs }.
 * Uso: npx tsx scripts/merge-redaccion.ts
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

type Redaccion = {
  slug: string;
  resumen: string;
  descripcion: string;
  dirigido_a: string;
  requisitos: string[];
  objetivos: string[];
  clases: { orden: number; tipo: string; duracion_min: number }[];
  faqs: { pregunta: string; respuesta: string }[];
};

const DIR = "data/redaccion";
const catalogo = JSON.parse(readFileSync("data/catalogo.json", "utf8"));
const porSlug = new Map<string, Record<string, unknown>>(
  catalogo.cursos.map((c: { slug: string }) => [c.slug, c]),
);

let n = 0;
const faltan: string[] = [];
for (const archivo of existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith(".json")) : []) {
  const lista: Redaccion[] = JSON.parse(readFileSync(`${DIR}/${archivo}`, "utf8"));
  for (const r of lista) {
    const curso = porSlug.get(r.slug) as { clases: { orden: number }[] } | undefined;
    if (!curso) {
      faltan.push(`${archivo}: slug desconocido ${r.slug}`);
      continue;
    }
    Object.assign(curso, {
      resumen: r.resumen,
      descripcion: r.descripcion,
      dirigido_a: r.dirigido_a,
      requisitos: r.requisitos,
      objetivos: r.objetivos,
      faqs: r.faqs,
      clases: curso.clases.map((cl) => {
        const nueva = r.clases.find((x) => x.orden === cl.orden);
        return nueva ? { ...cl, tipo: nueva.tipo, duracion_min: nueva.duracion_min } : cl;
      }),
    });
    n++;
  }
}

writeFileSync("data/catalogo.json", JSON.stringify(catalogo, null, 2) + "\n");
console.log(`${n} cursos fusionados`);
for (const f of faltan) console.error(f);
const verificar = catalogo.cursos.filter((c: object) => JSON.stringify(c).includes("[VERIFICAR]"));
for (const c of verificar) console.log(`[VERIFICAR] en ${c.slug}`);
if (faltan.length) process.exit(1);
