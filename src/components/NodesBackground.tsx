/** Red de nodos dorados muy tenue (SVG determinista, sin imágenes). */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

export function nodesSvg(seed: number, w = 1200, h = 640, n = 46) {
  const r = rng(seed);
  const puntos = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, g: r() }));
  const lineas: string[] = [];
  puntos.forEach((p, i) => {
    const cercanos = puntos
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((c) => c.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const c of cercanos) {
      if (c.d < 260) {
        const q = puntos[c.j];
        lineas.push(`M${p.x.toFixed(0)} ${p.y.toFixed(0)}L${q.x.toFixed(0)} ${q.y.toFixed(0)}`);
      }
    }
  });
  return { puntos, d: lineas.join("") };
}

export function NodesBackground({
  intensity = "tenue",
  seed = 7,
  className = "",
}: {
  intensity?: "tenue" | "minima";
  seed?: number;
  className?: string;
}) {
  const { puntos, d } = nodesSvg(seed);
  const op = intensity === "tenue" ? 0.22 : 0.1;
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g opacity={op}>
        <path d={d} stroke="var(--oro)" strokeWidth="0.8" fill="none" />
        {puntos.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.g > 0.85 ? 3.2 : 1.8} fill="var(--oro)" />
        ))}
      </g>
    </svg>
  );
}
