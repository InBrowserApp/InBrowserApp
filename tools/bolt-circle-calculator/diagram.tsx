import type { Layout } from "./core/layout"

export function Diagram({ layout, label }: { layout: Layout; label: string }) {
  const { positions, pcd, hole, overlap } = layout
  const ratio = overlap ? 0 : hole / pcd
  const r = 111 / (1 + ratio)
  const size = ratio ? r * ratio : Math.min(4, 210 / positions.length)
  const every = Math.ceil(positions.length / 18)
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="-147 -147 294 294"
      className="mx-auto w-full max-w-[23rem] text-foreground"
      direction="ltr"
    >
      <path
        d="M-115 0H115 M0 -115V115"
        stroke="currentColor"
        strokeOpacity=".25"
        strokeWidth=".8"
      />
      <circle
        r={r}
        stroke="currentColor"
        strokeDasharray="4 3"
        strokeOpacity=".5"
        fill="none"
      />
      <circle r="1.8" fill="currentColor" />
      {positions.map(({ n, dx, dy }, i) => (
        <g
          key={n}
          className={i === 0 ? "text-blue-600 dark:text-blue-400" : ""}
        >
          <circle
            cx={r * dx}
            cy={-r * dy}
            r={size}
            fill="currentColor"
            fillOpacity={ratio ? 0.12 : 1}
            stroke="currentColor"
            strokeWidth={Math.min(1.4, size / 2)}
          />
          {ratio > 0 && size < 2 && (
            <circle
              cx={r * dx}
              cy={-r * dy}
              r={Math.min(1.5, 180 / positions.length)}
              fill="currentColor"
            />
          )}
          {i % every === 0 && (i === 0 || positions.length - i >= every) && (
            <text
              x={128 * dx}
              y={-128 * dy}
              fill="currentColor"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="12"
              fontWeight={i === 0 ? 700 : 500}
            >
              {n}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
