"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { botonClases } from "./ui";

export function QuickVerify() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const v = q.trim();
        router.push(v ? `/verificar/?q=${encodeURIComponent(v)}` : "/verificar/");
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="verificar-rapido" className="sr-only">
        Ingresa un DNI o un código de certificado
      </label>
      <input
        id="verificar-rapido"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="DNI o código AIT-…"
        autoComplete="off"
        className="min-h-12 flex-1 rounded-[6px] border border-carbon bg-negro px-4 font-mono text-marfil placeholder:font-sans placeholder:text-piedra/70"
      />
      <button type="submit" className={botonClases("oro", "min-h-12")}>
        <ShieldCheck aria-hidden className="h-5 w-5" strokeWidth={1.5} /> Verificar
      </button>
    </form>
  );
}
