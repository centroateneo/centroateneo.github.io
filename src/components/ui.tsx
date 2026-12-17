import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Variante = "oro" | "borde" | "fantasma";

const ESTILOS: Record<Variante, string> = {
  oro: "bg-oro text-negro hover:bg-oro-claro active:bg-oro-profundo",
  borde: "border border-oro text-oro-claro hover:bg-oro/10 active:border-oro-profundo",
  fantasma: "text-marfil hover:text-oro-claro",
};

export function botonClases(variant: Variante = "oro", extra = "") {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] px-5 py-2.5 text-[15px] font-semibold transition-colors ${ESTILOS[variant]} ${extra}`;
}

export function Button({
  variant = "oro",
  href,
  className = "",
  children,
  ...props
}: { variant?: Variante; href?: string; className?: string; children: ReactNode } & Omit<
  ComponentProps<"button">,
  "className"
>) {
  const clases = botonClases(variant, className);
  if (href) {
    const externo = /^https?:/.test(href);
    return externo ? (
      <a href={href} className={clases} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <Link href={href} className={clases}>
        {children}
      </Link>
    );
  }
  return (
    <button className={clases} {...props}>
      {children}
    </button>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-oro">{eyebrow}</p>
      )}
      <Tag className="font-serif text-[32px] font-semibold leading-tight text-marfil sm:text-[40px]">
        {title}
      </Tag>
      {children && <div className="mt-4 text-piedra">{children}</div>}
    </div>
  );
}

/** Línea dorada fina, separador "de imprenta". */
export function Filete({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`h-px w-16 bg-oro ${className}`} />;
}
