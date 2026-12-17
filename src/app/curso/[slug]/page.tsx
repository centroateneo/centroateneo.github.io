import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, CheckCircle2, Clock, Layers, MonitorPlay, Share2, Signal } from "lucide-react";
import { CertificatePreview } from "@/components/CertificatePreview";
import { CourseArt } from "@/components/CourseArt";
import { CourseCard, NIVEL } from "@/components/CourseCard";
import { Faq } from "@/components/Faq";
import { Temario } from "@/components/Temario";
import { Container, botonClases } from "@/components/ui";
import { getCategoria, getCurso, getCursos } from "@/lib/catalogo";
import { courseJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { limpiarMarcas as L } from "@/lib/texto";
import { waCompartir, waLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCursos().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/curso/[slug]">): Promise<Metadata> {
  const curso = getCurso((await params).slug);
  if (!curso) return {};
  return {
    title: curso.titulo,
    description: L(curso.resumen),
    alternates: { canonical: `/curso/${curso.slug}/` },
    openGraph: {
      title: curso.titulo,
      description: L(curso.resumen),
      url: `/curso/${curso.slug}/`,
      images: [{ url: `/og/${curso.slug}.png`, width: 1200, height: 630 }],
    },
  };
}

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-carbon pt-8">
      <h2 className="font-serif text-[28px] font-semibold text-marfil">{titulo}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function CursoPage({ params }: PageProps<"/curso/[slug]">) {
  const curso = getCurso((await params).slug);
  if (!curso) notFound();
  const cat = getCategoria(curso.siglas)!;
  const totalMin = curso.clases.reduce((s, c) => s + c.duracion_min, 0);
  const relacionados = getCursos({ siglas: curso.siglas })
    .filter((c) => c.slug !== curso.slug)
    .slice(0, 3);
  const consultar = waLink(`Hola, quiero información del curso ${curso.titulo}`);
  const compartir = waCompartir(`${curso.titulo} · Ateneo de Ingeniería y Tecnología ${SITE_URL}/curso/${curso.slug}/`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd(curso)) }}
      />
      <div className="border-b border-carbon bg-gradient-to-b from-grafito to-negro">
        <Container className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_380px]">
          <div>
            <nav aria-label="Ruta" className="text-sm text-piedra">
              <Link href="/cursos/" className="hover:text-marfil">Cursos</Link> <span aria-hidden>/</span>{" "}
              <Link href={`/cursos/${cat.slug}/`} className="hover:text-marfil">{cat.nombre}</Link>
            </nav>
            <h1 className="mt-5 font-serif text-[36px] font-semibold leading-[1.1] sm:text-[48px]">{curso.titulo}</h1>
            <p className="mt-5 max-w-2xl text-lg text-piedra">{L(curso.resumen)}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-marfil">
              <li className="inline-flex items-center gap-2"><Signal aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />{NIVEL[curso.nivel]}</li>
              <li className="inline-flex items-center gap-2"><Clock aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />{curso.horas} horas académicas</li>
              <li className="inline-flex items-center gap-2"><Layers aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />{curso.clases.length} clases · {totalMin} min de contenido</li>
              <li className="inline-flex items-center gap-2"><MonitorPlay aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />Virtual</li>
              <li className="inline-flex items-center gap-2"><Award aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} />Certificado verificable</li>
            </ul>
          </div>

          <aside className="self-start overflow-hidden rounded-[8px] border border-carbon bg-grafito lg:sticky lg:top-24">
            <CourseArt siglas={curso.siglas} seed={curso.slug} className="hidden aspect-[16/9] w-full lg:block" />
            <div className="p-6">
              {curso.gratuito ? (
                <>
                  <p className="font-serif text-[32px] font-semibold text-oro-claro">Gratis</p>
                  <p className="text-sm text-piedra">El curso es gratis; pagas solo si deseas el certificado (S/ {curso.precio_certificado}).</p>
                </>
              ) : (
                <>
                  <p className="font-serif text-[32px] font-semibold text-oro-claro">S/ {curso.precio_curso}</p>
                  <p className="text-sm text-piedra">Certificado: S/ {curso.precio_certificado}</p>
                </>
              )}
              <a href={consultar} target="_blank" rel="noopener noreferrer" className={botonClases("oro", "mt-5 w-full")}>
                Consultar por WhatsApp
              </a>
              <a href={compartir} target="_blank" rel="noopener noreferrer" className={botonClases("fantasma", "mt-2 w-full text-sm")}>
                <Share2 aria-hidden className="h-4 w-4" strokeWidth={1.5} /> Compartir por WhatsApp
              </a>
            </div>
          </aside>
        </Container>
      </div>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <Seccion titulo="Sobre el curso">
            <div className="space-y-4 text-piedra">
              {L(curso.descripcion).split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </Seccion>
          <Seccion titulo="Al terminar podrás">
            <ul className="grid gap-3 sm:grid-cols-2">
              {curso.objetivos.map((o) => (
                <li key={o} className="flex gap-3 text-marfil">
                  <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-oro" strokeWidth={1.5} />
                  <span>{L(o).replace(/\.$/, "")}</span>
                </li>
              ))}
            </ul>
          </Seccion>
          <Seccion titulo="Temario">
            <Temario clases={curso.clases} />
            <p className="mt-3 text-sm text-piedra">Cada clase termina con un cuestionario corto. El curso cierra con un examen final (nota mínima 14 de 20).</p>
          </Seccion>
          <div className="grid gap-10 sm:grid-cols-2">
            <Seccion titulo="¿A quién va dirigido?">
              <p className="text-piedra">{L(curso.dirigido_a)}</p>
            </Seccion>
            <Seccion titulo="Requisitos">
              <ul className="list-disc space-y-1.5 pl-5 text-piedra marker:text-oro">
                {curso.requisitos.map((r) => <li key={r}>{L(r)}</li>)}
              </ul>
            </Seccion>
          </div>
          <Seccion titulo="Tu certificado">
            <CertificatePreview curso={curso} />
          </Seccion>
          <Seccion titulo="Preguntas frecuentes">
            <Faq items={curso.faqs.map((f) => ({ pregunta: L(f.pregunta), respuesta: L(f.respuesta) }))} />
          </Seccion>
        </div>
      </Container>

      {relacionados.length > 0 && (
        <section className="border-t border-carbon bg-grafito/30">
          <Container className="py-14">
            <h2 className="font-serif text-[28px] font-semibold">Más cursos de {cat.nombre}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((c) => <CourseCard key={c.slug} curso={c} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
