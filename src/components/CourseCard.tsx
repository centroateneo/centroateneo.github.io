import Link from "next/link";
import { Award, Clock, Layers } from "lucide-react";
import { getCategoria, type Curso } from "@/lib/catalogo";
import { CourseArt } from "./CourseArt";
import { Price } from "./Price";

const NIVEL: Record<Curso["nivel"], string> = {
  básico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

export function CourseCard({ curso }: { curso: Curso }) {
  const categoria = getCategoria(curso.siglas);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[8px] border border-carbon bg-grafito transition-colors hover:border-oro/60">
      <div className="relative aspect-[16/9] overflow-hidden">
        <CourseArt siglas={curso.siglas} seed={curso.slug} className="h-full w-full" />
        {curso.gratuito && (
          <span className="absolute left-3 top-3 rounded-[6px] bg-oro px-2 py-0.5 text-xs font-semibold text-negro">
            Gratis
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-oro">{categoria?.nombre}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-marfil">
          <Link href={`/curso/${curso.slug}/`} className="after:absolute after:inset-0">
            {curso.titulo}
          </Link>
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-piedra">
          <li>{NIVEL[curso.nivel]}</li>
          <li className="inline-flex items-center gap-1">
            <Clock aria-hidden className="h-4 w-4" strokeWidth={1.5} /> {curso.horas} h académicas
          </li>
          <li className="inline-flex items-center gap-1">
            <Layers aria-hidden className="h-4 w-4" strokeWidth={1.5} /> {curso.clases.length} clases
          </li>
          <li>Virtual</li>
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <Price curso={curso} />
          <span className="inline-flex shrink-0 items-center gap-1 rounded-[6px] border border-carbon px-2 py-1 text-xs text-marfil">
            <Award aria-hidden className="h-3.5 w-3.5 text-oro" strokeWidth={1.5} /> Certificado
          </span>
        </div>
        <span className="mt-4 text-sm font-semibold text-oro-claro group-hover:underline">Ver curso →</span>
      </div>
    </article>
  );
}

export { NIVEL };
