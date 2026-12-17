import type { Curso, Nivel, Siglas } from "./catalogo";
import { normalizar } from "./texto";

export type Filtro = {
  q?: string;
  siglas?: Siglas[];
  nivel?: Nivel[];
  horasMax?: number;
  gratis?: boolean;
};

export function filtrarCursos(cursos: Curso[], f: Filtro): Curso[] {
  const terminos = normalizar(f.q ?? "").split(/\s+/).filter(Boolean);
  return cursos.filter((c) => {
    if (f.siglas?.length && !f.siglas.includes(c.siglas)) return false;
    if (f.nivel?.length && !f.nivel.includes(c.nivel)) return false;
    if (f.horasMax && c.horas > f.horasMax) return false;
    if (f.gratis && !c.gratuito) return false;
    if (terminos.length) {
      const texto = normalizar([c.titulo, c.resumen, ...c.clases.map((cl) => cl.titulo)].join(" "));
      if (!terminos.every((t) => texto.includes(t))) return false;
    }
    return true;
  });
}
