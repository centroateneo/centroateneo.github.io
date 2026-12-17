import type { Metadata } from "next";
import { MapPin, MessageCircle, MonitorPlay } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container, botonClases } from "@/components/ui";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { EMPRESA } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp. Ateneo de Ingeniería y Tecnología, Pucallpa, Ucayali.",
  alternates: { canonical: "/contacto/" },
};

export default function ContactoPage() {
  const tel = EMPRESA.whatsapp.replace(/^51(\d{3})(\d{3})(\d{3})$/, "+51 $1 $2 $3");
  return (
    <>
      <PageHeader eyebrow="Contacto" title="Conversemos">
        La forma más rápida de comunicarte con el Ateneo es por WhatsApp.
      </PageHeader>
      <Container className="grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div className="flex gap-4">
            <MessageCircle aria-hidden className="h-7 w-7 shrink-0 text-oro" strokeWidth={1.5} />
            <div>
              <h2 className="text-lg font-semibold">WhatsApp</h2>
              <p className="font-mono text-piedra">{tel}</p>
              <a href={waLink("Hola, tengo una consulta.")} target="_blank" rel="noopener noreferrer" className={botonClases("oro", "mt-3")}>
                Escribir ahora
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <MapPin aria-hidden className="h-7 w-7 shrink-0 text-oro" strokeWidth={1.5} />
            <div>
              <h2 className="text-lg font-semibold">Ubicación</h2>
              <p className="text-piedra">{EMPRESA.ciudad}, Perú</p>
            </div>
          </div>
          <div className="flex gap-4">
            <MonitorPlay aria-hidden className="h-7 w-7 shrink-0 text-oro" strokeWidth={1.5} />
            <div>
              <h2 className="text-lg font-semibold">Modalidad</h2>
              <p className="text-piedra">Plataforma virtual: estudia desde cualquier lugar del Perú.</p>
            </div>
          </div>
        </div>
        <div className="rounded-[8px] border border-carbon bg-grafito p-6 sm:p-8">
          <h2 className="font-serif text-[28px] font-semibold">Déjanos tu consulta</h2>
          <div className="mt-6">
            <WhatsAppForm
              encabezado="Hola, tengo una consulta para el Ateneo."
              campos={[
                { name: "nombre", label: "Nombre", required: true, autoComplete: "name" },
                { name: "celular", label: "Celular", type: "tel", autoComplete: "tel" },
                { name: "mensaje", label: "Mensaje", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
