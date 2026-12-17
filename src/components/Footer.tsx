import Link from "next/link";
import { BookOpenText } from "lucide-react";
import { getCategorias } from "@/lib/catalogo";
import { AVISO_LEGAL, EMPRESA, SITE_DESCRIPTOR } from "@/lib/site";
import { Logo } from "./Logo";

const LEGALES = [
  { href: "/preguntas-frecuentes/", label: "Preguntas frecuentes" },
  { href: "/terminos/", label: "Términos de uso" },
  { href: "/privacidad/", label: "Política de privacidad" },
  { href: "/contacto/", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-carbon bg-grafito/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo variant="vertical" className="h-36 w-auto" />
          <p className="mt-4 font-serif text-lg italic text-piedra">{SITE_DESCRIPTOR}</p>
          <p className="mt-2 text-sm text-piedra">{EMPRESA.ciudad} · Plataforma virtual</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-oro">Especialidades</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {getCategorias().map((c) => (
              <li key={c.siglas}>
                <Link href={`/cursos/${c.slug}/`} className="text-piedra hover:text-marfil">
                  {c.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-oro">El Ateneo</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/nosotros/" className="text-piedra hover:text-marfil">Nosotros</Link></li>
            <li><Link href="/verificar/" className="text-piedra hover:text-marfil">Verificar certificado</Link></li>
            <li><Link href="/empresas/" className="text-piedra hover:text-marfil">Capacitación para empresas</Link></li>
            {LEGALES.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-piedra hover:text-marfil">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link
            href="/libro-de-reclamaciones/"
            className="mt-6 inline-flex items-center gap-3 rounded-[8px] border border-carbon px-4 py-3 text-sm text-marfil hover:border-oro"
          >
            <BookOpenText aria-hidden className="h-6 w-6 text-oro" strokeWidth={1.5} />
            Libro de Reclamaciones
          </Link>
        </div>
      </div>
      <div className="border-t border-carbon">
        <div className="mx-auto max-w-6xl space-y-2 px-5 py-6 text-xs leading-relaxed text-piedra sm:px-8">
          <p>{AVISO_LEGAL}</p>
          <p>
            {EMPRESA.razonSocial} · RUC {EMPRESA.ruc} · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
