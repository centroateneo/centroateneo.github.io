import type { Metadata } from "next";
import { Compass, Eye } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Container, Filete } from "@/components/ui";
import { AVISO_LEGAL, EMPRESA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "El Ateneo de Ingeniería y Tecnología es un centro de capacitación profesional en ingeniería, construcción y tecnología con sede en Pucallpa.",
  alternates: { canonical: "/nosotros/" },
};

const VALORES = [
  { t: "Rigor", d: "Contenido revisado y alineado a la normativa peruana vigente." },
  { t: "Práctica", d: "Cada curso termina en algo que sabes hacer." },
  { t: "Comunidad", d: "Los ateneístas aprenden, comparten y se recomiendan entre sí." },
  { t: "Transparencia", d: "Todo certificado es verificable en línea." },
  { t: "Accesibilidad", d: "Cursos de bajo costo y una puerta de entrada gratuita." },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHeader eyebrow="Nosotros" title="Un ateneo clásico con herramientas actuales">
        Formamos a profesionales y técnicos de ingeniería, construcción y tecnología desde Pucallpa, con
        capacitación práctica que se aplica al día siguiente.
      </PageHeader>

      <Container className="grid gap-6 py-16 md:grid-cols-2">
        <article className="rounded-[8px] border border-carbon bg-grafito p-8">
          <Compass aria-hidden className="h-8 w-8 text-oro" strokeWidth={1.5} />
          <h2 className="mt-5 font-serif text-[28px] font-semibold">Misión</h2>
          <p className="mt-3 text-piedra">
            Formar profesionales y técnicos de ingeniería, construcción y tecnología con capacitación
            práctica, actualizada y accesible, que se aplique al día siguiente en obra, en oficina o en código.
          </p>
        </article>
        <article className="rounded-[8px] border border-carbon bg-grafito p-8">
          <Eye aria-hidden className="h-8 w-8 text-oro" strokeWidth={1.5} />
          <h2 className="mt-5 font-serif text-[28px] font-semibold">Visión</h2>
          <p className="mt-3 text-piedra">
            Ser al 2030 la comunidad de capacitación técnica de referencia en la Amazonía peruana,
            reconocida por la utilidad real de sus cursos y por la investigación aplicada que publica.
          </p>
        </article>
      </Container>

      <section className="border-y border-carbon bg-grafito/30 py-16">
        <Container>
          <h2 className="font-serif text-[32px] font-semibold">Valores</h2>
          <Filete className="mt-4" />
          <ul aria-label="Valores" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {VALORES.map((v, i) => (
              <li key={v.t}>
                <span className="font-mono text-sm text-oro">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-marfil">{v.t}</h3>
                <p className="mt-2 text-sm text-piedra">{v.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-[32px] font-semibold">Ateneístas</h2>
          <p className="mt-4 text-piedra">
            Así llamamos a quienes estudian y se forman con nosotros. Un ateneo era, en la tradición
            clásica, el lugar donde se reunía la gente a aprender y a discutir ideas. Queremos que el
            Ateneo sea eso para la ingeniería y la tecnología en la Amazonía: un lugar de estudio serio y de
            comunidad.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-[32px] font-semibold">Respaldo empresarial</h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-piedra">
            <dt className="text-marfil">Razón social</dt>
            <dd>{EMPRESA.razonSocial}</dd>
            <dt className="text-marfil">RUC</dt>
            <dd className="font-mono">{EMPRESA.ruc}</dd>
            <dt className="text-marfil">Sede</dt>
            <dd>{EMPRESA.ciudad}, Perú · Plataforma virtual</dd>
          </dl>
          <p className="mt-6 rounded-[8px] border border-carbon p-5 text-sm text-piedra">{AVISO_LEGAL}</p>
        </div>
      </Container>
    </>
  );
}
