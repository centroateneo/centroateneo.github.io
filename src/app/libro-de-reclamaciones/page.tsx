import type { Metadata } from "next";
import { BookOpenText } from "lucide-react";
import { DatosProveedor } from "@/components/DatosProveedor";
import { PageHeader, Prose } from "@/components/PageHeader";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Libro de Reclamaciones",
  alternates: { canonical: "/libro-de-reclamaciones/" },
};

export default function LibroPage() {
  return (
    <>
      <PageHeader eyebrow="Atención al consumidor" title="Libro de Reclamaciones">
        Conforme al Código de Protección y Defensa del Consumidor, ponemos a tu disposición este Libro de
        Reclamaciones virtual.
      </PageHeader>
      <Container className="grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <BookOpenText aria-hidden className="h-10 w-10 text-oro" strokeWidth={1.25} />
          <h2 className="font-serif text-[28px] font-semibold">Datos del proveedor</h2>
          <DatosProveedor />
          <Prose>
            <p>
              <strong>Reclamo:</strong> disconformidad relacionada con los productos o servicios.{" "}
              <strong>Queja:</strong> disconformidad no relacionada con los productos o servicios, o malestar
              respecto a la atención al público.
            </p>
            <p>La respuesta se enviará en un plazo máximo de 15 días hábiles.</p>
          </Prose>
        </div>
        <div id="formulario-reclamo" />
      </Container>
    </>
  );
}
