import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { getCategorias } from "@/lib/catalogo";
import { Logo } from "./Logo";
import { MobileMenu, type ItemMenu } from "./MobileMenu";
import { botonClases } from "./ui";

const ITEMS: ItemMenu[] = [
  { href: "/cursos/", label: "Cursos" },
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/empresas/", label: "Empresas" },
  { href: "/verificar/", label: "Verificar certificado" },
];

export function Header() {
  const categorias = getCategorias().map((c) => ({ href: `/cursos/${c.slug}/`, label: c.nombre }));
  return (
    <header className="sticky top-0 z-40 border-b border-carbon bg-negro/90 backdrop-blur supports-[backdrop-filter]:bg-negro/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
        <Link href="/" aria-label="Inicio · Ateneo de Ingeniería y Tecnología" className="shrink-0">
          <Logo variant="horizontal" className="h-10 w-auto lg:h-12" priority />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <Link
              href="/cursos/"
              className="inline-flex items-center gap-1 px-3 py-2 text-[15px] text-marfil hover:text-oro-claro"
            >
              Cursos <ChevronDown aria-hidden className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-[8px] border border-carbon bg-grafito p-2 shadow-2xl">
                {categorias.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="block rounded-[6px] px-3 py-2 text-sm text-piedra hover:bg-carbon hover:text-marfil"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {ITEMS.slice(1).map((i) => (
            <Link key={i.href} href={i.href} className="px-3 py-2 text-[15px] text-marfil hover:text-oro-claro">
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/ingresar/" className={botonClases("borde", "min-h-10 py-2")}>
            Ingresar
          </Link>
          <Link href="/registro/" className={botonClases("oro", "min-h-10 py-2")}>
            Crear cuenta
          </Link>
        </div>

        <MobileMenu items={ITEMS} categorias={categorias} />
      </div>
    </header>
  );
}
