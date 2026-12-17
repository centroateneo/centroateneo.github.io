import type { Curso } from "@/lib/catalogo";
import { DIRECTOR, EMPRESA, SITE_URL } from "@/lib/site";
import { Logo } from "./Logo";

/** Vista previa ilustrativa del certificado, con datos de ejemplo. */
export function CertificatePreview({ curso }: { curso: Curso }) {
  const dominio = SITE_URL.replace("https://", "");
  return (
    <figure>
      <div
        aria-label={`Vista previa del certificado del curso ${curso.titulo} con datos de ejemplo`}
        role="img"
        className="relative aspect-[297/210] w-full overflow-hidden rounded-[4px] bg-marfil p-[3%] text-negro shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex h-full flex-col items-center border border-oro-profundo p-[1.5%]">
          <div className="flex h-full w-full flex-col items-center border border-oro-profundo/60 px-[5%] py-[3%] text-center">
            <Logo variant="vertical" tone="claro" className="h-[22%] w-auto" />
            <p className="mt-[2%] font-serif text-[clamp(10px,2.6vw,22px)] font-bold tracking-[0.14em]">
              CERTIFICADO DE APROBACIÓN
            </p>
            <p className="text-[clamp(6px,1.2vw,10px)] text-negro/70">Otorgado a:</p>
            <p className="font-serif text-[clamp(11px,3vw,26px)] font-semibold">Nombre Apellido Apellido</p>
            <p className="text-[clamp(6px,1.2vw,10px)] text-negro/70">
              identificado con DNI N.° 12345678, por haber aprobado satisfactoriamente el curso
            </p>
            <p className="mt-[1%] text-[clamp(7px,1.6vw,13px)] font-semibold">{curso.titulo}</p>
            <p className="text-[clamp(6px,1.2vw,10px)] text-negro/70">
              con una duración de {curso.horas} horas académicas, con calificación de 17 (diecisiete).
            </p>
            <div className="mt-auto flex w-full items-end justify-between gap-2 text-left">
              <div className="text-[clamp(5px,1vw,8px)] leading-tight">
                <div className="mb-1 w-[clamp(60px,18vw,150px)] border-t border-negro/60" />
                <p className="font-semibold">{DIRECTOR.nombre}</p>
                <p className="text-negro/70">{DIRECTOR.cargo}</p>
              </div>
              <div className="text-right">
                <div className="ml-auto grid h-[clamp(22px,7vw,56px)] w-[clamp(22px,7vw,56px)] grid-cols-5 gap-px border border-negro/40 p-[2px]">
                  {Array.from({ length: 25 }, (_, i) => (
                    <span key={i} className={(i * 7) % 3 === 0 ? "bg-negro" : ""} />
                  ))}
                </div>
                <p className="mt-1 font-mono text-[clamp(5px,1vw,8px)]">AIT-2027-{curso.siglas}-000000-00</p>
              </div>
            </div>
            <p className="mt-[1%] text-[clamp(4px,0.8vw,7px)] text-negro/60">
              Emitido por {EMPRESA.razonSocial} – RUC {EMPRESA.ruc}. Verifique su autenticidad en {dominio}/verificar
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-piedra">
        Vista previa con datos de ejemplo. Cada certificado lleva un código y un QR que cualquiera puede
        verificar en línea.
      </figcaption>
    </figure>
  );
}
