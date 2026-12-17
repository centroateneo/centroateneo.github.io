import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { NodesBackground } from "./NodesBackground";
import { Container, botonClases } from "./ui";

export function ProximamenteAula({ titulo }: { titulo: string }) {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden">
      <NodesBackground intensity="minima" seed={11} />
      <Container className="relative py-24 text-center">
        <GraduationCap aria-hidden className="mx-auto h-12 w-12 text-oro" strokeWidth={1.25} />
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-oro">{titulo}</p>
        <h1 className="mt-3 font-serif text-[40px] font-semibold sm:text-[52px]">El aula virtual abre pronto</h1>
        <p className="mx-auto mt-4 max-w-xl text-piedra">
          Estamos preparando la plataforma de alumnos. Mientras tanto, explora el catálogo o escríbenos si
          quieres saber más de un curso.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/cursos/" className={botonClases("oro", "min-h-12 px-7")}>
            Ver cursos
          </Link>
          <a href={waLink("Hola, quiero información sobre el aula virtual del Ateneo.")} target="_blank" rel="noopener noreferrer" className={botonClases("borde", "min-h-12 px-7")}>
            Escribir por WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
