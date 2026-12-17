import type { Metadata } from "next";
import { BookMarked } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Investigación",
  robots: { index: false, follow: true },
};

export default function InvestigacionPage() {
  return (
    <>
      <PageHeader eyebrow="Investigación aplicada" title="Artículos, guías y casos de estudio" />
      <Container className="py-20 text-center">
        <BookMarked aria-hidden className="mx-auto h-10 w-10 text-oro" strokeWidth={1.25} />
        <p className="mx-auto mt-5 max-w-lg text-piedra">
          Aquí publicaremos los artículos técnicos, guías y casos de estudio del Ateneo. Las primeras
          publicaciones están en preparación.
        </p>
      </Container>
    </>
  );
}
