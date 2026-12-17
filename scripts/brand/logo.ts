/**
 * Genera el logotipo del Ateneo en SVG (textos convertidos a trazos).
 * Uso: npx tsx scripts/brand/logo.ts [propuestas|final <a|b|c>]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";

export const C = {
  oro: "#C9A54C",
  oroClaro: "#E3C77D",
  oroProfundo: "#9C7A2E",
  negro: "#0E0E10",
  marfil: "#F4EFE4",
  blanco: "#FFFFFF",
} as const;

const fuente = (ruta: string) => {
  const buf = readFileSync(ruta);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const FS = "node_modules/@fontsource";
export const F = {
  serif700: fuente(`${FS}/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff`),
  serif600i: fuente(`${FS}/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff`),
  sans500: fuente(`${FS}/inter/files/inter-latin-500-normal.woff`),
};

type Texto = { d: string; ancho: number };

/** Convierte un texto a un path SVG con tracking (en em). */
export function texto(font: opentype.Font, s: string, size: number, tracking = 0): Texto {
  let x = 0;
  const partes: string[] = [];
  const glyphs = font.stringToGlyphs(s);
  glyphs.forEach((g, i) => {
    partes.push(g.getPath(x, 0, size).toPathData(2));
    x += ((g.advanceWidth ?? 0) / font.unitsPerEm) * size;
    if (i < glyphs.length - 1) x += tracking * size;
  });
  return { d: partes.join(""), ancho: x };
}

export type Variante = "a" | "b" | "c";

/** Isotipo en una caja de 100 × 100. `fondo` se usa para recortar los anillos de C. */
export function isotipo(v: Variante, color: string, fondo: string | null = null): string {
  const hinge = { x: 50, y: 21 };
  const pieI = { x: 29, y: 80 };
  const pieD = { x: 71, y: 80 };
  const topI = { x: 47.6, y: 25 };
  const topD = { x: 52.4, y: 25 };
  const enPierna = (top: { x: number; y: number }, pie: { x: number; y: number }, y: number) =>
    top.x + ((pie.x - top.x) * (y - top.y)) / (pie.y - top.y);
  const s = `stroke="${color}"`;
  const f = `fill="${color}"`;
  const partes: string[] = [];

  // Círculo exterior de trazo fino.
  partes.push(`<circle cx="50" cy="50" r="46.5" fill="none" ${s} stroke-width="1.6"/>`);
  if (v === "c") partes.push(`<circle cx="50" cy="50" r="43" fill="none" ${s} stroke-width="0.7"/>`);

  // Mango y bisagra del compás.
  partes.push(`<line x1="50" y1="8.5" x2="50" y2="16.5" ${s} stroke-width="3" stroke-linecap="round"/>`);
  partes.push(`<circle cx="${hinge.x}" cy="${hinge.y}" r="4.4" fill="none" ${s} stroke-width="2.2"/>`);
  partes.push(`<circle cx="${hinge.x}" cy="${hinge.y}" r="1.2" ${f}/>`);

  // Piernas.
  if (v === "c") {
    partes.push(`<polygon points="45.6,24.5 49.2,25.8 30.2,80 28.2,80" ${f}/>`);
    partes.push(`<polygon points="54.4,24.5 50.8,25.8 69.8,80 71.8,80" ${f}/>`);
  } else {
    partes.push(`<line x1="${topI.x}" y1="${topI.y}" x2="${pieI.x}" y2="${pieI.y}" ${s} stroke-width="3.6"/>`);
    partes.push(`<line x1="${topD.x}" y1="${topD.y}" x2="${pieD.x}" y2="${pieD.y}" ${s} stroke-width="3.6"/>`);
  }
  // Aguja (izquierda) y mina (derecha).
  partes.push(`<line x1="${pieI.x}" y1="${pieI.y}" x2="27.7" y2="87" ${s} stroke-width="1.2" stroke-linecap="round"/>`);
  partes.push(`<polygon points="69.2,80 72.8,80 71.6,86.5" ${f}/>`);

  // Travesaño con tres nodos.
  if (v === "b") {
    // Arco trazado desde la bisagra: el compás dibuja la red.
    const R = 40;
    const punto = (top: typeof topI, pie: typeof pieI) => {
      let lo = top.y, hi = pie.y;
      for (let i = 0; i < 40; i++) {
        const y = (lo + hi) / 2;
        const x = enPierna(top, pie, y);
        if (Math.hypot(x - hinge.x, y - hinge.y) < R) lo = y; else hi = y;
      }
      return { x: enPierna(top, pie, lo), y: lo };
    };
    const a = punto(topI, pieI);
    const b = punto(topD, pieD);
    const m = { x: 50, y: hinge.y + R };
    partes.push(`<path d="M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${R} ${R} 0 0 0 ${b.x.toFixed(2)} ${b.y.toFixed(2)}" fill="none" ${s} stroke-width="1.6"/>`);
    for (const p of [a, m, b]) partes.push(`<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="4.2" ${f}/>`);
  } else {
    const y = 60;
    const xi = enPierna(topI, pieI, y);
    const xd = enPierna(topD, pieD, y);
    partes.push(`<line x1="${xi.toFixed(2)}" y1="${y}" x2="${xd.toFixed(2)}" y2="${y}" ${s} stroke-width="1.6"/>`);
    for (const x of [xi, 50, xd]) {
      if (v === "c") {
        partes.push(`<circle cx="${x.toFixed(2)}" cy="${y}" r="4.2" fill="${fondo ?? "none"}" ${s} stroke-width="1.6"/>`);
      } else {
        partes.push(`<circle cx="${x.toFixed(2)}" cy="${y}" r="4.2" ${f}/>`);
      }
    }
  }
  return partes.join("");
}

type Tono = { iso: string; texto: string; linea: string; fondo: string | null };
export const TONOS = {
  oscuro: { iso: C.oro, texto: C.marfil, linea: C.oro, fondo: C.negro },
  claro: { iso: C.oroProfundo, texto: C.negro, linea: C.oroProfundo, fondo: C.marfil },
  oro: { iso: C.oro, texto: C.oro, linea: C.oro, fondo: null },
  negro: { iso: C.negro, texto: C.negro, linea: C.negro, fondo: null },
  blanco: { iso: C.blanco, texto: C.blanco, linea: C.blanco, fondo: null },
} satisfies Record<string, Tono>;

const svg = (w: number, h: number, cuerpo: string, titulo: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="${titulo}"><title>${titulo}</title>${cuerpo}</svg>\n`;

const TITULO = "Ateneo de Ingeniería y Tecnología";

function bloqueTexto(t: Tono) {
  const nombre = texto(F.serif700, "ATENEO", 46, 0.12);
  const sub = texto(F.sans500, "DE INGENIERÍA Y TECNOLOGÍA", 8.6, 0.16);
  const desc = texto(F.serif600i, "Centro de Investigación y Capacitación", 13.5, 0.01);
  return { nombre, sub, desc, t };
}

export function horizontal(v: Variante, t: Tono): string {
  const { nombre, sub, desc } = bloqueTexto(t);
  const z = 12; // zona de seguridad
  const x0 = z + 100 + 18;
  const ancho = Math.max(nombre.ancho, sub.ancho, desc.ancho);
  const cuerpo = [
    `<g transform="translate(${z} ${z})">${isotipo(v, t.iso, t.fondo)}</g>`,
    `<path transform="translate(${x0} ${z + 44})" d="${nombre.d}" fill="${t.texto}"/>`,
    `<path transform="translate(${x0 + 1} ${z + 60})" d="${sub.d}" fill="${t.texto}"/>`,
    `<line x1="${x0 + 1}" y1="${z + 70}" x2="${(x0 + ancho).toFixed(1)}" y2="${z + 70}" stroke="${t.linea}" stroke-width="0.8"/>`,
    `<path transform="translate(${x0 + 1} ${z + 87})" d="${desc.d}" fill="${t.texto}"/>`,
  ].join("");
  return svg(x0 + ancho + z, 100 + 2 * z, cuerpo, TITULO);
}

export function vertical(v: Variante, t: Tono): string {
  const { nombre, sub, desc } = bloqueTexto(t);
  const z = 12;
  const ancho = Math.max(nombre.ancho, sub.ancho, desc.ancho, 100) + 2 * z;
  const cx = ancho / 2;
  const cuerpo = [
    `<g transform="translate(${(cx - 50).toFixed(1)} ${z})">${isotipo(v, t.iso, t.fondo)}</g>`,
    `<path transform="translate(${(cx - nombre.ancho / 2).toFixed(1)} ${z + 160})" d="${nombre.d}" fill="${t.texto}"/>`,
    `<path transform="translate(${(cx - sub.ancho / 2).toFixed(1)} ${z + 178})" d="${sub.d}" fill="${t.texto}"/>`,
    `<line x1="${(cx - 40).toFixed(1)}" y1="${z + 190}" x2="${(cx + 40).toFixed(1)}" y2="${z + 190}" stroke="${t.linea}" stroke-width="0.8"/>`,
    `<path transform="translate(${(cx - desc.ancho / 2).toFixed(1)} ${z + 208})" d="${desc.d}" fill="${t.texto}"/>`,
  ].join("");
  return svg(ancho, 208 + 2 * z + 4, cuerpo, TITULO);
}

export function soloIsotipo(v: Variante, color: string, fondo: string | null = null): string {
  return svg(100, 100, isotipo(v, color, fondo), TITULO);
}

function main() {
  const [modo, elegida] = process.argv.slice(2);
  if (modo === "propuestas") {
    mkdirSync("public/brand/propuestas", { recursive: true });
    for (const v of ["a", "b", "c"] as Variante[]) {
      writeFileSync(`public/brand/propuestas/${v}-oscuro.svg`, horizontal(v, TONOS.oscuro));
      writeFileSync(`public/brand/propuestas/${v}-claro.svg`, horizontal(v, TONOS.claro));
      writeFileSync(`public/brand/propuestas/${v}-vertical.svg`, vertical(v, TONOS.oscuro));
      writeFileSync(`public/brand/propuestas/${v}-isotipo.svg`, soloIsotipo(v, C.oro, C.negro));
    }
    return;
  }
  if (modo === "final" && ["a", "b", "c"].includes(elegida)) {
    const v = elegida as Variante;
    mkdirSync("public/brand", { recursive: true });
    writeFileSync("public/brand/horizontal.svg", horizontal(v, TONOS.oscuro));
    writeFileSync("public/brand/horizontal-claro.svg", horizontal(v, TONOS.claro));
    writeFileSync("public/brand/vertical.svg", vertical(v, TONOS.oscuro));
    writeFileSync("public/brand/vertical-claro.svg", vertical(v, TONOS.claro));
    writeFileSync("public/brand/isotipo.svg", soloIsotipo(v, C.oro));
    writeFileSync("public/brand/mono-oro.svg", horizontal(v, TONOS.oro));
    writeFileSync("public/brand/mono-negro.svg", horizontal(v, TONOS.negro));
    writeFileSync("public/brand/mono-blanco.svg", horizontal(v, TONOS.blanco));
    writeFileSync("src/app/icon.svg", soloIsotipo(v, C.oro, C.negro).replace(
      "<title>",
      `<rect width="100" height="100" rx="18" fill="${C.negro}"/><title>`,
    ));
    return;
  }
  console.error("Uso: logo.ts propuestas | final <a|b|c>");
  process.exit(1);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/brand/logo.ts")) main();
