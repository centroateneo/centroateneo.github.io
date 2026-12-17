import type { ReactNode } from "react";
import { NodesBackground } from "./NodesBackground";
import { Container } from "./ui";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-carbon bg-gradient-to-b from-negro to-grafito">
      <NodesBackground intensity="minima" seed={title.length} />
      <Container className="relative py-14 sm:py-20">
        {eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-oro">{eyebrow}</p>}
        <h1 className="max-w-3xl font-serif text-[40px] font-semibold leading-[1.08] sm:text-[52px]">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-piedra">{children}</div>}
      </Container>
    </section>
  );
}

/** Texto largo (páginas legales e informativas). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-5 text-piedra [&_a]:text-oro-claro [&_a:hover]:underline [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:text-marfil [&_li]:pl-1 [&_strong]:text-marfil [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-oro">
      {children}
    </div>
  );
}
