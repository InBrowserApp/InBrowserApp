// A schematic side view. Center the virtual corner and keep the two
// tangent points a fixed distance from it so the guides remain readable.
export function Diagram({ angle, label }: { angle: number; label: string }) {
  const half = (angle * Math.PI) / 360
  const c = Math.cos(half),
    s = Math.sin(half)
  const x = 32 * c,
    y = -32 * s
  const r = x / s
  return (
    <svg
      role="img"
      aria-label={label}
      className="h-40 w-full rounded-lg bg-muted/60"
      viewBox={`-132 ${-Math.max(64, 106 * s) - 19} 264 ${Math.max(64, 106 * s) + 64 * s + 34}`}
    >
      <g fill="none" stroke="currentColor">
        <path
          d={`M ${-x} ${y} L ${60 * c} ${60 * s} M 0 0 L ${x} ${y}`}
          strokeDasharray="4 3"
        />
        <path
          d={`M ${-102 * c} ${-102 * s} L ${-x} ${y} A ${r} ${r} 0 0 0 ${x} ${y} L ${102 * c} ${-102 * s}`}
          strokeWidth="5"
        />
        <path
          d={`M ${-64 * c} ${-64 * s} A 64 64 0 0 1 ${64 * c} ${-64 * s}`}
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2"
        />
        <path
          d={`M ${44 * c} ${-44 * s} A 44 44 0 0 1 ${44 * c} ${44 * s}`}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth="2"
        />
      </g>
      <circle r="3" fill="currentColor" />
      <g textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="600">
        <text x={-102 * c - 12} y={-102 * s + 5}>
          A
        </text>
        <text x={102 * c + 12} y={-102 * s + 5}>
          B
        </text>
      </g>
    </svg>
  )
}
