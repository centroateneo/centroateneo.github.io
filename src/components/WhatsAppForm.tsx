"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { botonClases } from "./ui";

export type Campo = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "textarea";
  required?: boolean;
  autoComplete?: string;
};

/** Formulario que arma un mensaje y lo abre en WhatsApp (no guarda datos en el sitio). */
export function WhatsAppForm({
  campos,
  encabezado,
  boton = "Enviar por WhatsApp",
}: {
  campos: Campo[];
  encabezado: string;
  boton?: string;
}) {
  const [valores, setValores] = useState<Record<string, string>>({});
  const input =
    "mt-1.5 w-full rounded-[6px] border border-carbon bg-negro px-3.5 py-2.5 text-marfil placeholder:text-piedra/60";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const lineas = campos
          .filter((c) => valores[c.name]?.trim())
          .map((c) => `${c.label}: ${valores[c.name].trim()}`);
        window.open(waLink([encabezado, "", ...lineas].join("\n")), "_blank", "noopener");
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      {campos.map((c) => (
        <label key={c.name} className={`text-sm text-marfil ${c.type === "textarea" ? "sm:col-span-2" : ""}`}>
          {c.label}
          {c.required && <span className="text-oro"> *</span>}
          {c.type === "textarea" ? (
            <textarea
              name={c.name}
              required={c.required}
              rows={4}
              className={input}
              onChange={(e) => setValores((v) => ({ ...v, [c.name]: e.target.value }))}
            />
          ) : (
            <input
              name={c.name}
              type={c.type ?? "text"}
              required={c.required}
              autoComplete={c.autoComplete}
              min={c.type === "number" ? 1 : undefined}
              className={input}
              onChange={(e) => setValores((v) => ({ ...v, [c.name]: e.target.value }))}
            />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" className={botonClases("oro", "min-h-12 w-full sm:w-auto")}>
          <Send aria-hidden className="h-4 w-4" strokeWidth={1.5} /> {boton}
        </button>
        <p className="mt-3 text-xs text-piedra">
          Se abrirá WhatsApp con tu mensaje listo para enviar. No guardamos estos datos en el sitio.
        </p>
      </div>
    </form>
  );
}
