type Variante = "horizontal" | "vertical" | "isotipo";
type Tono = "color" | "claro" | "oro" | "negro" | "blanco";

const DIMENSIONES: Record<Variante, { w: number; h: number }> = {
  horizontal: { w: 352, h: 124 },
  vertical: { w: 220, h: 244 },
  isotipo: { w: 100, h: 100 },
};

export function logoSrc(variant: Variante, tone: Tono): string {
  if (variant === "isotipo") return "/brand/isotipo.svg";
  if (tone === "oro" || tone === "negro" || tone === "blanco") return `/brand/mono-${tone}.svg`;
  return `/brand/${variant}${tone === "claro" ? "-claro" : ""}.svg`;
}

export function Logo({
  variant = "horizontal",
  tone = "color",
  className,
  priority = false,
}: {
  variant?: Variante;
  tone?: Tono;
  className?: string;
  priority?: boolean;
}) {
  const { w, h } = DIMENSIONES[variant];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoSrc(variant, tone)}
      alt="Ateneo de Ingeniería y Tecnología"
      width={w}
      height={h}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
