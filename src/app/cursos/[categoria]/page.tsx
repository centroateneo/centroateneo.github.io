import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CourseCard } from "@/components/CourseCard";
import { Container } from "@/components/ui";
import { getCategoria, getCategorias, getCursos } from "@/lib/catalogo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategorias().map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cursos/[categoria]">): Promise<Metadata> {
  const cat = getCategoria((await params).categoria);
  if (!cat) return {};
  return {
    title: `Cursos de ${cat.nombre}`,
    description: cat.descripcion,
    alternates: { canonical: `/cursos/${cat.slug}/` },
  };
}

export default async function CategoriaPage({ params }: PageProps<"/cursos/[categoria]">) {
  const cat = getCategoria((await params).categoria);
  if (!cat) notFound();
  const cursos = getCursos({ siglas: cat.siglas });

  return (
    <Container className="py-12 sm:py-16">
      <nav aria-label="Ruta" className="text-sm text-piedra">
        <Link href="/cursos/" className="hover:text-marfil">Cursos</Link> <span aria-hidden>/</span>{" "}
        <span className="text-marfil">{cat.nombre}</span>
      </nav>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-oro/60">
          <CategoryIcon siglas={cat.siglas} className="h-8 w-8 text-oro" />
        </span>
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.2em] text-oro">{cat.siglas}</p>
          <h1 className="mt-1 font-serif text-[36px] font-semibold leading-tight sm:text-[44px]">{cat.nombre}</h1>
          <p className="mt-4 text-piedra">{cat.descripcion}</p>
          <p className="mt-2 text-piedra">
            <span className="text-marfil">Dirigida a:</span> {cat.publico}.
          </p>
          <p className="mt-4 text-sm text-oro-claro">{cursos.length} cursos</p>
        </div>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((c) => (
          <CourseCard key={c.slug} curso={c} />
        ))}
      </div>
    </Container>
  );
}
