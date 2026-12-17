"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { botonClases } from "./ui";

export type ItemMenu = { href: string; label: string };

export function MobileMenu({ items, categorias }: { items: ItemMenu[]; categorias: ItemMenu[] }) {
  const [abierto, setAbierto] = useState(false);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const abrirRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const disparador = abrirRef.current;
    cerrarRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      disparador?.focus();
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <button
        ref={abrirRef}
        type="button"
        aria-label="Abrir menú"
        aria-expanded={abierto}
        onClick={() => setAbierto(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] text-marfil hover:text-oro-claro lg:hidden"
      >
        <Menu aria-hidden className="h-6 w-6" strokeWidth={1.5} />
      </button>
      {abierto && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-negro/70" onClick={cerrar} aria-hidden />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-carbon bg-grafito p-6"
          >
            <div className="flex justify-end">
              <button
                ref={cerrarRef}
                type="button"
                aria-label="Cerrar menú"
                onClick={cerrar}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] hover:text-oro-claro"
              >
                <X aria-hidden className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Principal" className="mt-2 flex flex-col">
              {items.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  onClick={cerrar}
                  className="border-b border-carbon py-3.5 text-lg text-marfil hover:text-oro-claro"
                >
                  {i.label}
                </Link>
              ))}
            </nav>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-oro">Especialidades</p>
            <div className="mt-2 flex flex-col">
              {categorias.map((c) => (
                <Link key={c.href} href={c.href} onClick={cerrar} className="py-2 text-piedra hover:text-marfil">
                  {c.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto grid gap-3 pt-8">
              <Link href="/ingresar/" onClick={cerrar} className={botonClases("borde")}>
                Ingresar
              </Link>
              <Link href="/registro/" onClick={cerrar} className={botonClases("oro")}>
                Crear cuenta
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
