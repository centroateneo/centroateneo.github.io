import { EMPRESA } from "@/lib/site";

export function DatosProveedor() {
  return (
    <dl className="grid gap-x-6 gap-y-2 rounded-[8px] border border-carbon bg-grafito p-5 text-sm sm:grid-cols-[auto_1fr]">
      <dt className="text-marfil">Razón social</dt>
      <dd className="text-piedra">{EMPRESA.razonSocial}</dd>
      <dt className="text-marfil">RUC</dt>
      <dd className="font-mono text-piedra">{EMPRESA.ruc}</dd>
      <dt className="text-marfil">Domicilio</dt>
      <dd className="text-piedra">{EMPRESA.domicilio}</dd>
      <dt className="text-marfil">Correo</dt>
      <dd className="text-piedra">{EMPRESA.correo}</dd>
      <dt className="text-marfil">Nombre comercial</dt>
      <dd className="text-piedra">Ateneo de Ingeniería y Tecnología</dd>
    </dl>
  );
}
