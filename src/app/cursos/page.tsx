import type { Metadata } from "next";
import { CourseCard } from "@/components/CourseCard";
import { Container, SectionTitle } from "@/components/ui";
import { getCategorias, getCursos } from "@/lib/catalogo";
import { CatalogoFiltros, type ItemIndice } from "./CatalogoFiltros";

export const metadata: Metadata = {
  title: "Catálogo de cursos",
  description:
    "120 cursos de seguridad, medio ambiente, ingeniería civil, construcción, arquitectura, ofimática, software, diseño y gestión pública, con certificado verificable.",
  alternates: { canonical: "/cursos/" },
};

export default function CursosPage() {
  const cursos = getCursos();
  const indice: ItemIndice[] = cursos.map((c) => ({
    slug: c.slug,
    siglas: c.siglas,
    nivel: c.nivel,
    horas: c.horas,
    gratuito: c.gratuito,
    titulo: c.titulo,
    resumen: c.resumen,
    clases: c.clases.map((cl) => ({ titulo: cl.titulo })),
  }));
  const tarjetas = Object.fromEntries(cursos.map((c) => [c.slug, <CourseCard key={c.slug} curso={c} />]));

  return (
    <Container className="py-12 sm:py-16">
      <SectionTitle as="h1" eyebrow="Catálogo" title="Cursos con certificado verificable">
        Elige por especialidad, nivel o duración. Todos los cursos son virtuales y se aprueban con un
        examen final.
      </SectionTitle>
      <div className="mt-10">
        <CatalogoFiltros
          indice={indice}
          categorias={getCategorias().map((c) => ({ siglas: c.siglas, nombre: c.nombre }))}
          tarjetas={tarjetas}
        />
      </div>
    </Container>
  );
}
