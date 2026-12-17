import { ChevronDown } from "lucide-react";

export function Faq({ items }: { items: { pregunta: string; respuesta: string }[] }) {
  return (
    <div className="divide-y divide-carbon border-y border-carbon">
      {items.map((f) => (
        <details key={f.pregunta} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-marfil hover:text-oro-claro">
            {f.pregunta}
            <ChevronDown
              aria-hidden
              className="h-5 w-5 shrink-0 text-oro transition-transform group-open:rotate-180"
              strokeWidth={1.5}
            />
          </summary>
          <p className="pb-5 pr-8 text-piedra">{f.respuesta}</p>
        </details>
      ))}
    </div>
  );
}
