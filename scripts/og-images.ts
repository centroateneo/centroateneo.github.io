/**
 * Genera public/og/<slug>.png (1200×630) para cada curso y public/og/default.png.
 * Los textos se convierten a trazos, así no depende de las fuentes del sistema.
 * Uso: npx tsx scripts/og-images.ts
 */
import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { C, F, isotipo, texto } from "./brand/logo";
import { nodesSvg } from "../src/components/NodesBackground";

type Curso = { slug: string; siglas: string; titulo: string; horas: number; gratuito: boolean };
type Categoria = { siglas: string; nombre: string };

const { cursos, categorias } = JSON.parse(readFileSync("data/catalogo.json", "utf8")) as {
  cursos: Curso[];
  categorias: Categoria[];
};

function lineas(s: string, size: number, max: number): string[] {
  const palabras = s.split(" ");
  const out: string[] = [];
  let actual = "";
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (texto(F.serif700, prueba, size).ancho > max && actual) {
      out.push(actual);
      actual = p;
    } else actual = prueba;
  }
  if (actual) out.push(actual);
  return out;
}

function svg(titulo: string, etiqueta: string, pie: string, seed: number): string {
  const { puntos, d } = nodesSvg(seed, 1200, 630, 40);
  let size = 76;
  let ls = lineas(titulo, size, 1000);
  while (ls.length > 3 && size > 48) ls = lineas(titulo, (size -= 6), 1000);
  const alto = size * 1.12;
  const y0 = 330 - ((ls.length - 1) * alto) / 2;
  const titulos = ls
    .map((l, i) => `<path transform="translate(100 ${(y0 + i * alto).toFixed(0)})" d="${texto(F.serif700, l, size).d}" fill="${C.marfil}"/>`)
    .join("");
  const eti = texto(F.sans500, etiqueta.toUpperCase(), 22, 0.16);
  const marca = texto(F.serif700, "ATENEO", 30, 0.12);
  const pieT = texto(F.sans500, pie, 22, 0.02);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.negro}"/>
<g opacity="0.18"><path d="${d}" stroke="${C.oro}" stroke-width="1" fill="none"/>${puntos.map((p) => `<circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="${p.g > 0.85 ? 4 : 2.4}" fill="${C.oro}"/>`).join("")}</g>
<rect x="40" y="40" width="1120" height="550" fill="none" stroke="${C.oro}" stroke-width="1.5"/>
<g transform="translate(100 88) scale(0.72)">${isotipo("b", C.oro, C.negro)}</g>
<path transform="translate(190 134)" d="${marca.d}" fill="${C.marfil}"/>
<path transform="translate(100 ${(y0 - size - 10).toFixed(0)})" d="${eti.d}" fill="${C.oro}"/>
${titulos}
<line x1="100" y1="520" x2="180" y2="520" stroke="${C.oro}" stroke-width="2"/>
<path transform="translate(100 556)" d="${pieT.d}" fill="${C.marfil}" opacity="0.8"/>
</svg>`;
}

async function main() {
  mkdirSync("public/og", { recursive: true });
  const nombre = new Map(categorias.map((c) => [c.siglas, c.nombre]));
  await sharp(Buffer.from(svg("Capacitación que se aplica en obra, en oficina y en código.", "Ateneo de Ingeniería y Tecnología", "Cursos con certificado verificable · centroateneo.github.io", 7)))
    .png()
    .toFile("public/og/default.png");
  let i = 0;
  for (const c of cursos) {
    const pie = `${c.horas} horas académicas · ${c.gratuito ? "Curso gratuito" : "Virtual"} · Certificado verificable`;
    await sharp(Buffer.from(svg(c.titulo, nombre.get(c.siglas) ?? c.siglas, pie, ++i * 97)))
      .png({ compressionLevel: 9, palette: true })
      .toFile(`public/og/${c.slug}.png`);
  }
  console.log(`${cursos.length + 1} imágenes OG`);
}

main();
