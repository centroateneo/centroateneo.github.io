import type { Curso } from "@/lib/catalogo";

export function formatPrecio(curso: Curso): string {
  const curso_ = curso.gratuito ? "Gratis" : `S/ ${curso.precio_curso}`;
  return `${curso_} · certificado S/ ${curso.precio_certificado}`;
}

export function Price({ curso, className = "" }: { curso: Curso; className?: string }) {
  return (
    <p className={`text-sm ${className}`}>
      <span className="font-semibold text-oro-claro">
        {curso.gratuito ? "Gratis" : `S/ ${curso.precio_curso}`}
      </span>
      <span className="text-piedra"> · certificado S/ {curso.precio_certificado}</span>
    </p>
  );
}
