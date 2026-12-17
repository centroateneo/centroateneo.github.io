import type { Siglas } from "@/lib/catalogo";
import { ICONOS } from "./CategoryIcon";
import { nodesSvg } from "./NodesBackground";

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Ilustración determinista de curso: red de nodos + ícono de la categoría (16:9). */
export function CourseArt({
  siglas,
  seed,
  className = "",
}: {
  siglas: Siglas;
  seed: string;
  className?: string;
}) {
  const h = hash(seed);
  const { puntos, d } = nodesSvg(h, 320, 180, 18);
  const Icono = ICONOS[siglas];
  const gid = `g${h.toString(36)}`;
  const cx = 200 + (h % 60);
  return (
    <svg
      viewBox="0 0 320 180"
      className={className}
      role="presentation"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--grafito)" />
          <stop offset="1" stopColor="var(--negro)" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${gid})`} />
      <g opacity="0.35">
        <path d={d} stroke="var(--oro-profundo)" strokeWidth="0.7" fill="none" />
        {puntos.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.g > 0.8 ? 2.6 : 1.5} fill="var(--oro)" />
        ))}
      </g>
      <circle cx={cx} cy="90" r="46" fill="none" stroke="var(--oro)" strokeWidth="0.8" opacity="0.6" />
      <Icono x={cx - 26} y={64} width={52} height={52} color="var(--oro-claro)" strokeWidth={1.25} />
      <text
        x="20"
        y="160"
        fill="var(--piedra)"
        fontSize="11"
        letterSpacing="2"
        fontFamily="var(--font-jetbrains), monospace"
      >
        {siglas}
      </text>
    </svg>
  );
}
