"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function CursosTabs({
  tabs,
}: {
  tabs: { id: string; nombre: string; contenido: ReactNode }[];
}) {
  const [activa, setActiva] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const mover = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const n = (activa + delta + tabs.length) % tabs.length;
    setActiva(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Especialidades"
        onKeyDown={mover}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === activa}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === activa ? 0 : -1}
            onClick={() => setActiva(i)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
              i === activa
                ? "border-oro bg-oro text-negro"
                : "border-carbon text-piedra hover:border-oro/60 hover:text-marfil"
            }`}
          >
            {t.nombre}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={i !== activa}
          className="mt-6"
        >
          {t.contenido}
        </div>
      ))}
    </div>
  );
}
