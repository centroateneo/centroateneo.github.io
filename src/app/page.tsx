import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Building, Headphones, QrCode, Timer } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CourseCard } from "@/components/CourseCard";
import { Faq } from "@/components/Faq";
import { CursosTabs } from "@/components/home/CursosTabs";
import { NodesBackground } from "@/components/NodesBackground";
import { QuickVerify } from "@/components/QuickVerify";
import { Container, SectionTitle, botonClases } from "@/components/ui";
import { contarCursos, getCategorias, getCurso, getCursos } from "@/lib/catalogo";
import { getFaqsDestacadas } from "@/lib/faqs";
import { EMPRESA } from "@/lib/site";
import { limpiarMarcas } from "@/lib/texto";

const CONFIANZA = [
  { Icono: QrCode, t: "Certificados con código QR" },
  { Icono: Headphones, t: "Clases en video, texto y audio" },
  { Icono: Timer, t: "Aprende a tu ritmo" },
  { Icono: Building, t: `Respaldo de ${EMPRESA.razonSocial}` },
];

function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative rotate-[-3deg] rounded-[4px] bg-marfil p-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <div className="border border-oro-profundo p-1.5">
          <div className="flex aspect-[297/210] flex-col items-center justify-center gap-2 border border-oro-profundo/50 px-6 text-center text-negro">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/isotipo.svg" alt="" className="h-10 w-10" />
            <p className="font-serif text-lg font-bold tracking-[0.14em] sm:text-2xl">CERTIFICADO DE APROBACIÓN</p>
            <div className="h-px w-24 bg-oro-profundo" />
            <p className="font-serif text-xl font-semibold sm:text-3xl">Nombre del Ateneísta</p>
            <p className="max-w-xs text-[11px] text-negro/70 sm:text-xs">
              por haber aprobado satisfactoriamente el curso con una duración de 24 horas académicas
            </p>
            <p className="mt-2 font-mono text-[10px] text-negro/70">AIT-2027-SST-000123-K7</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-[8px] border border-exito/50 bg-grafito px-4 py-3 shadow-2xl sm:-left-8">
        <BadgeCheck className="h-7 w-7 text-exito" strokeWidth={1.5} />
        <div>
          <p className="text-sm font-semibold text-marfil">Certificado válido</p>
          <p className="text-xs text-piedra">Verificado en línea</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const categorias = getCategorias();
  const gratuito = getCurso("autocad-moderno-con-ia")!;

  return (
    <>
      {/* 1. Portada */}
      <section className="relative overflow-hidden border-b border-carbon bg-gradient-to-b from-negro to-grafito">
        <NodesBackground intensity="tenue" />
        <Container className="relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-oro">
              Centro de Investigación y Capacitación
            </p>
            <h1 className="font-serif text-[40px] font-semibold leading-[1.05] text-marfil sm:text-[56px] lg:text-[64px]">
              Capacitación que se aplica en obra, en oficina y en código.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-piedra">
              Cursos de ingeniería, construcción, seguridad y tecnología con certificado verificable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/cursos/" className={botonClases("oro", "min-h-12 px-7")}>
                Ver cursos <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link href="/verificar/" className={botonClases("borde", "min-h-12 px-7")}>
                Verificar certificado
              </Link>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* 2. Barra de confianza */}
      <section className="border-b border-carbon">
        <Container>
          <ul aria-label="Por qué el Ateneo" className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {CONFIANZA.map(({ Icono, t }) => (
              <li key={t} className="flex items-center gap-3 text-sm text-marfil">
                <Icono aria-hidden className="h-6 w-6 shrink-0 text-oro" strokeWidth={1.5} />
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Especialidades */}
      <section className="py-20">
        <Container>
          <SectionTitle eyebrow="Especialidades" title="Nueve áreas, un mismo rigor">
            Cada especialidad reúne cursos prácticos alineados a la normativa peruana vigente.
          </SectionTitle>
          <ul aria-label="Especialidades" className="mt-12 grid gap-px overflow-hidden rounded-[8px] border border-carbon bg-carbon sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((c) => (
              <li key={c.siglas} className="group relative bg-negro p-6 transition-colors hover:bg-grafito">
                <div className="flex items-start justify-between">
                  <CategoryIcon siglas={c.siglas} className="h-8 w-8 text-oro" />
                  <span className="font-mono text-xs tracking-[0.2em] text-piedra">{c.siglas}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-marfil">
                  <Link href={`/cursos/${c.slug}/`} className="after:absolute after:inset-0">
                    {c.nombre}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-piedra">{c.descripcion}</p>
                <p className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-oro-claro">{contarCursos(c.siglas)} cursos</span>
                  <span className="text-piedra group-hover:text-marfil">Ver cursos →</span>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Cursos por especialidad */}
      <section className="border-y border-carbon bg-grafito/30 py-20">
        <Container>
          <SectionTitle eyebrow="Catálogo" title="Cursos por especialidad" />
          <div className="mt-10">
            <CursosTabs
              tabs={categorias.map((c) => ({
                id: c.slug,
                nombre: c.nombre,
                contenido: (
                  <>
                    <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:px-0">
                      {getCursos({ siglas: c.siglas }).slice(0, 8).map((curso) => (
                        <div key={curso.slug} className="w-[280px] shrink-0 snap-start sm:w-[300px]">
                          <CourseCard curso={curso} />
                        </div>
                      ))}
                    </div>
                    <Link href={`/cursos/${c.slug}/`} className="mt-4 inline-block text-sm font-semibold text-oro-claro hover:underline">
                      Ver los {contarCursos(c.siglas)} cursos de {c.nombre} →
                    </Link>
                  </>
                ),
              }))}
            />
          </div>
        </Container>
      </section>

      {/* 5. Curso gratuito destacado */}
      <section className="py-20">
        <Container>
          <div className="relative overflow-hidden rounded-[8px] border border-oro/50 bg-grafito p-8 sm:p-12">
            <NodesBackground intensity="minima" seed={21} />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-oro">Curso gratuito de entrada</p>
                <h2 className="mt-3 font-serif text-[32px] font-semibold leading-tight sm:text-[40px]">{gratuito.titulo}</h2>
                <p className="mt-4 max-w-2xl text-piedra">{limpiarMarcas(gratuito.resumen)}</p>
                <p className="mt-4 text-lg text-oro-claro">El curso es gratis; pagas solo si deseas el certificado.</p>
              </div>
              <Link href={`/curso/${gratuito.slug}/`} className={botonClases("oro", "min-h-12 px-7")}>
                Conocer el curso <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Verificador rápido */}
      <section className="border-y border-carbon bg-grafito/30 py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionTitle eyebrow="Transparencia" title="Verifica un certificado">
            Todo certificado del Ateneo se puede comprobar en línea. Ingresa el DNI del titular o el
            código impreso en el certificado.
          </SectionTitle>
          <div className="rounded-[8px] border border-carbon bg-negro p-6">
            <QuickVerify />
            <p className="mt-3 flex items-center gap-2 text-xs text-piedra">
              <Award aria-hidden className="h-4 w-4 text-oro" strokeWidth={1.5} /> También puedes escanear el QR del certificado.
            </p>
          </div>
        </Container>
      </section>

      {/* 9. Para empresas */}
      <section className="py-20">
        <Container>
          <div className="flex flex-col gap-6 border-y border-oro/40 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-[32px] font-semibold">Capacitamos a tu equipo</h2>
              <p className="mt-2 max-w-xl text-piedra">
                Cursos a medida para empresas, contratistas y municipalidades, con certificados verificables
                para cada participante.
              </p>
            </div>
            <Link href="/empresas/" className={botonClases("borde", "min-h-12 px-7")}>
              Solicitar cotización
            </Link>
          </div>
        </Container>
      </section>

      {/* 11. Preguntas frecuentes */}
      <section className="pb-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow="Dudas" title="Preguntas frecuentes">
            <Link href="/preguntas-frecuentes/" className="text-oro-claro hover:underline">
              Ver todas las preguntas →
            </Link>
          </SectionTitle>
          <Faq items={getFaqsDestacadas()} />
        </Container>
      </section>

      {/* 12. Llamado final */}
      <section className="relative overflow-hidden border-t border-carbon bg-grafito">
        <NodesBackground intensity="minima" seed={3} />
        <Container className="relative py-20 text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-[36px] font-semibold leading-tight sm:text-[48px]">
            Únete a la comunidad de ateneístas
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-piedra">
            Aprende, comparte y crece con profesionales de ingeniería y tecnología de la Amazonía y de todo el Perú.
          </p>
          <Link href="/registro/" className={botonClases("oro", "mt-8 min-h-12 px-8")}>
            Crear cuenta gratis
          </Link>
        </Container>
      </section>
    </>
  );
}
