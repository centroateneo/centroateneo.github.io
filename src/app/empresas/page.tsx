import type { Metadata } from "next";
import { ClipboardList, FileBadge2, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { WhatsAppForm } from "@/components/WhatsAppForm";

export const metadata: Metadata = {
  title: "Capacitación para empresas",
  description:
    "Cursos a medida para empresas, contratistas y municipalidades: seguridad, obra, gestión pública y tecnología, con certificados verificables.",
  alternates: { canonical: "/empresas/" },
};

const PUNTOS = [
  { Icono: ClipboardList, t: "A la medida de tu operación", d: "Elegimos los temas del catálogo que tu equipo necesita y los adaptamos a tus procesos y a tus obras." },
  { Icono: Users, t: "Para equipos de cualquier tamaño", d: "Desde una cuadrilla hasta las áreas técnicas de una municipalidad o un gobierno regional." },
  { Icono: FileBadge2, t: "Certificados verificables", d: "Cada participante recibe su certificado con código y QR, útil ante supervisiones y fiscalizaciones." },
];

export default function EmpresasPage() {
  return (
    <>
      <PageHeader eyebrow="Empresas y entidades" title="Capacitamos a tu equipo">
        Cursos a medida para empresas, contratistas y municipalidades, con la misma calidad y verificación
        que nuestros cursos abiertos.
      </PageHeader>
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr]">
        <ul className="space-y-8">
          {PUNTOS.map(({ Icono, t, d }) => (
            <li key={t} className="flex gap-4">
              <Icono aria-hidden className="h-7 w-7 shrink-0 text-oro" strokeWidth={1.5} />
              <div>
                <h2 className="text-lg font-semibold text-marfil">{t}</h2>
                <p className="mt-1 text-piedra">{d}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="rounded-[8px] border border-carbon bg-grafito p-6 sm:p-8">
          <h2 className="font-serif text-[28px] font-semibold">Solicitar cotización</h2>
          <p className="mt-2 text-sm text-piedra">Cuéntanos qué necesitas y te responderemos con una propuesta.</p>
          <div className="mt-6">
            <WhatsAppForm
              encabezado="Hola, quiero una cotización de capacitación para mi equipo."
              boton="Solicitar cotización"
              campos={[
                { name: "empresa", label: "Empresa o entidad", required: true, autoComplete: "organization" },
                { name: "contacto", label: "Nombre de contacto", required: true, autoComplete: "name" },
                { name: "celular", label: "Celular", type: "tel", required: true, autoComplete: "tel" },
                { name: "participantes", label: "N.° de participantes", type: "number" },
                { name: "cursos", label: "Cursos o temas de interés", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
