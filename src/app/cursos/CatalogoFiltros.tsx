"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import type { Curso, Nivel, Siglas } from "@/lib/catalogo";
import { filtrarCursos } from "@/lib/filtros";

export type ItemIndice = Pick<
  Curso,
  "slug" | "siglas" | "nivel" | "horas" | "gratuito" | "titulo" | "resumen"
> & { clases: { titulo: string }[] };

const NIVELES: { v: Nivel; l: string }[] = [
  { v: "básico", l: "Básico" },
  { v: "intermedio", l: "Intermedio" },
  { v: "avanzado", l: "Avanzado" },
];

const DURACIONES = [
  { v: 0, l: "Cualquier duración" },
  { v: 12, l: "Hasta 12 horas" },
  { v: 20, l: "Hasta 20 horas" },
  { v: 32, l: "Hasta 32 horas" },
];

function alternar<T>(lista: T[], v: T): T[] {
  return lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v];
}

export function CatalogoFiltros({
  indice,
  categorias,
  tarjetas,
}: {
  indice: ItemIndice[];
  categorias: { siglas: Siglas; nombre: string }[];
  tarjetas: Record<string, ReactNode>;
}) {
  const [q, setQ] = useState("");
  const [siglas, setSiglas] = useState<Siglas[]>([]);
  const [nivel, setNivel] = useState<Nivel[]>([]);
  const [horasMax, setHorasMax] = useState(0);
  const [gratis, setGratis] = useState(false);
  const [verFiltros, setVerFiltros] = useState(false);

  const visibles = useMemo(
    () => filtrarCursos(indice as Curso[], { q, siglas, nivel, horasMax, gratis }),
    [indice, q, siglas, nivel, horasMax, gratis],
  );
  const hayFiltros = q || siglas.length || nivel.length || horasMax || gratis;
  const limpiar = () => {
    setQ("");
    setSiglas([]);
    setNivel([]);
    setHorasMax(0);
    setGratis(false);
  };

  const check = "h-4 w-4 accent-[var(--oro)]";
  const panel = (
    <div className="space-y-7 text-sm">
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-oro">Especialidad</legend>
        <div className="space-y-2">
          {categorias.map((c) => (
            <label key={c.siglas} className="flex cursor-pointer items-center gap-2.5 text-piedra hover:text-marfil">
              <input
                type="checkbox"
                className={check}
                checked={siglas.includes(c.siglas)}
                onChange={() => setSiglas((s) => alternar(s, c.siglas))}
              />
              {c.nombre}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-oro">Nivel</legend>
        <div className="space-y-2">
          {NIVELES.map((n) => (
            <label key={n.v} className="flex cursor-pointer items-center gap-2.5 text-piedra hover:text-marfil">
              <input
                type="checkbox"
                className={check}
                checked={nivel.includes(n.v)}
                onChange={() => setNivel((s) => alternar(s, n.v))}
              />
              {n.l}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="duracion" className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-oro">
          Duración
        </label>
        <select
          id="duracion"
          value={horasMax}
          onChange={(e) => setHorasMax(Number(e.target.value))}
          className="w-full rounded-[6px] border border-carbon bg-negro px-3 py-2.5 text-marfil"
        >
          {DURACIONES.map((d) => (
            <option key={d.v} value={d.v}>
              {d.l}
            </option>
          ))}
        </select>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 text-piedra hover:text-marfil">
        <input type="checkbox" className={check} checked={gratis} onChange={() => setGratis((g) => !g)} />
        Solo cursos gratuitos
      </label>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside aria-label="Filtros">
        <button
          type="button"
          aria-expanded={verFiltros}
          aria-controls="panel-filtros"
          onClick={() => setVerFiltros((v) => !v)}
          className="flex w-full items-center gap-2 rounded-[8px] border border-carbon bg-grafito p-4 font-semibold text-marfil lg:hidden"
        >
          <SlidersHorizontal aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} /> Filtros
        </button>
        <div
          id="panel-filtros"
          className={`${verFiltros ? "block" : "hidden"} mt-4 rounded-[8px] border border-carbon bg-grafito p-4 lg:mt-0 lg:block lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {panel}
        </div>
      </aside>

      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-piedra"
              strokeWidth={1.5}
            />
            <input
              type="search"
              aria-label="Buscar cursos"
              placeholder="Buscar: IPERC, Revit, Excel…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-[6px] border border-carbon bg-grafito py-2.5 pl-9 pr-3 text-marfil placeholder:text-piedra/70"
            />
          </div>
          <p className="text-sm text-piedra" aria-live="polite">
            {visibles.length} {visibles.length === 1 ? "curso" : "cursos"}
            {hayFiltros ? (
              <button type="button" onClick={limpiar} className="ml-3 text-oro-claro underline-offset-4 hover:underline">
                Quitar filtros
              </button>
            ) : null}
          </p>
        </div>

        {visibles.length ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibles.map((c) => (
              <div key={c.slug}>{tarjetas[c.slug]}</div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[8px] border border-carbon p-8 text-center text-piedra">
            No encontramos cursos con esos filtros.{" "}
            <button type="button" onClick={limpiar} className="text-oro-claro hover:underline">
              Ver todos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
