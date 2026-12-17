/**
 * Valida data/redaccion/cat-<SIGLAS>.json sin tocar el catálogo (mismas reglas que
 * tests/unit/catalogo-contenido.test.ts). Uso: npx tsx scripts/validar-redaccion.ts SST
 */
import { readFileSync } from "node:fs";
import { findForbiddenWords } from "./check-forbidden-words";

const siglas = process.argv[2];
const cat = JSON.parse(readFileSync("data/catalogo.json", "utf8"));
const esperados = cat.cursos.filter((c: { siglas: string }) => c.siglas === siglas);
const red = JSON.parse(readFileSync(`data/redaccion/cat-${siglas}.json`, "utf8"));
const INF = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+(ar|er|ir)(l[oa]s?|se|les?)?\b/;
const errores: string[] = [];
const e = (slug: string, m: string) => errores.push(`${slug}: ${m}`);

for (const c of esperados) {
  const r = red.find((x: { slug: string }) => x.slug === c.slug);
  if (!r) { e(c.slug, "falta"); continue; }
  if (r.resumen.length < 120 || r.resumen.length > 200) e(c.slug, `resumen ${r.resumen.length} car.`);
  const p = r.descripcion.split(/\n\s*\n/).filter((x: string) => x.trim()).length;
  if (p < 2 || p > 3 || r.descripcion.length < 400) e(c.slug, `descripcion ${p} párrafos, ${r.descripcion.length} car.`);
  if (r.dirigido_a.length < 60) e(c.slug, "dirigido_a corto");
  if (r.requisitos.length < 1 || r.requisitos.length > 4) e(c.slug, "requisitos 1-4");
  if (r.objetivos.length < 3 || r.objetivos.length > 6) e(c.slug, "objetivos 3-6");
  for (const o of r.objetivos) if (!INF.test(o)) e(c.slug, `objetivo no empieza en infinitivo: ${o}`);
  if (r.clases.length !== c.clases.length) e(c.slug, `clases ${r.clases.length} ≠ ${c.clases.length}`);
  for (const cl of r.clases) {
    if (!["video", "texto", "audio"].includes(cl.tipo)) e(c.slug, `tipo ${cl.tipo}`);
    if (cl.duracion_min < 10 || cl.duracion_min > 45) e(c.slug, `duración ${cl.duracion_min}`);
  }
  if (!r.clases.some((x: { tipo: string }) => x.tipo === "video")) e(c.slug, "sin video");
  if (!r.clases.some((x: { tipo: string }) => x.tipo === "texto")) e(c.slug, "sin texto");
  if (r.faqs.length !== 3) e(c.slug, "faqs ≠ 3");
  for (const f of r.faqs) if (!f.pregunta.trim().endsWith("?") || f.respuesta.length <= 20) e(c.slug, "faq mal formada");
  const todo = [c.titulo, r.resumen, r.descripcion, r.dirigido_a, ...r.requisitos, ...r.objetivos, ...r.faqs.flatMap((f: { pregunta: string; respuesta: string }) => [f.pregunta, f.respuesta])].join("\n");
  const prohibidas = findForbiddenWords(todo);
  if (prohibidas.length) e(c.slug, `palabras prohibidas: ${prohibidas.join(", ")}`);
  if (/\d[\d.,]*\s*(alumnos|estudiantes|egresados|ateneístas)/i.test(todo)) e(c.slug, "cifra de alumnos");
}
if (errores.length) { console.error(errores.join("\n")); process.exit(1); }
console.log(`${siglas}: ${esperados.length} cursos válidos`);
