import { FileText, Headphones, PlayCircle } from "lucide-react";
import type { Clase } from "@/lib/catalogo";

const TIPO = {
  video: { Icono: PlayCircle, l: "Video" },
  texto: { Icono: FileText, l: "Lectura" },
  audio: { Icono: Headphones, l: "Audio" },
} as const;

export function Temario({ clases }: { clases: Clase[] }) {
  return (
    <ol aria-label="Temario" className="divide-y divide-carbon rounded-[8px] border border-carbon bg-grafito">
      {clases.map((c) => {
        const { Icono, l } = TIPO[c.tipo];
        return (
          <li key={c.orden} className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
            <span className="w-6 shrink-0 font-mono text-sm text-oro">{String(c.orden).padStart(2, "0")}</span>
            <span className="flex-1 text-marfil">{c.titulo}</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-piedra">
              <Icono aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />
              <span className="hidden sm:inline">{l} ·</span> {c.duracion_min} min
            </span>
          </li>
        );
      })}
    </ol>
  );
}
