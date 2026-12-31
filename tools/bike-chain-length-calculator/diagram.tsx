import type { pathLength } from "./core/chain"
export function Diagram({
  front,
  rear,
  r,
  s,
  k,
  cos,
  distance: c,
}: NonNullable<ReturnType<typeof pathLength>>) {
  const xA = r * k
  const yA = r * cos
  const xB = c + s * k
  const yB = s * cos
  const radius = Math.max(r, s)
  const pad = (r + s + c) * 0.04
  const height = radius + pad
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      className="h-36 w-full rounded-lg bg-muted/50"
      viewBox={[-r - pad, -height, c + r + s + 2 * pad, 2 * height].join(" ")}
    >
      <path
        d={`M0 0H${c}`}
        stroke="currentColor"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
        opacity=".45"
      />
      {[r, s].map((size, i) => (
        <g key={i} transform={`translate(${i * c})`}>
          <circle
            r={size}
            fill="currentColor"
            fillOpacity=".06"
            stroke="currentColor"
            strokeOpacity=".5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            r={size * 0.85}
            fill="none"
            stroke="currentColor"
            strokeOpacity=".28"
            strokeWidth={size * 0.16}
            strokeDasharray="0.5 0.35"
          />
          <circle r={size * 0.6} className="fill-card" />
          <text
            textAnchor="middle"
            y={size * 0.15}
            fontSize={size * 0.49}
            className="fill-current font-semibold"
          >
            {i ? rear : front}
          </text>
        </g>
      ))}
      <path
        d={`M${xA} ${-yA} L${xB} ${-yB}
            A${s} ${s} 0 ${k < 0 ? 1 : 0} 1 ${xB} ${yB}
            L${xA} ${yA}
            A${r} ${r} 0 ${k > 0 ? 1 : 0} 1 ${xA} ${-yA}Z`}
        fill="none"
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
