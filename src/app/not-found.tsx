import Link from "next/link";
import { Container, botonClases } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm tracking-[0.2em] text-oro">404</p>
      <h1 className="mt-3 font-serif text-[40px] font-semibold">No encontramos esta página</h1>
      <p className="mt-3 max-w-md text-piedra">Puede que el enlace haya cambiado. Prueba desde el catálogo.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/cursos/" className={botonClases("oro")}>Ver cursos</Link>
        <Link href="/" className={botonClases("borde")}>Ir al inicio</Link>
      </div>
    </Container>
  );
}
