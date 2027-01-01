import { memo } from "react"
function Diagram({ n, label }: { n: number; label: string }) {
  // Center one side below the origin so the apothem is vertical.
  const angle = Math.PI / n
  const vertices = Array.from({ length: n }, (_, i) => {
    const a = (2 * i + 1) * angle
    return { x: 96 * Math.sin(a), y: 96 * Math.cos(a) }
  })
  const { x, y } = vertices[0]!
  const tip = vertices[Math.floor((n * 3) / 8)]!
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="-118 -114 236 236"
      className="mx-auto w-full max-w-64 text-indigo-600 dark:text-indigo-400"
    >
      <circle
        r="96"
        fill="none"
        stroke="currentColor"
        strokeDasharray="4 4"
        opacity=".45"
      />
      <polygon
        points={vertices.map((p) => p.x + "," + p.y).join(" ")}
        fill="currentColor"
        fillOpacity=".07"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g
        stroke="currentColor"
        className="text-foreground"
        strokeWidth="1.6"
        fill="none"
      >
        <path d={`M0 ${y}V0 L${tip.x} ${tip.y}`} />
        {x > 10 && <path d={`M0 ${y - 8}h8v8`} />}
      </g>
      <circle r="3" className="fill-foreground" />
      <circle cx={tip.x} cy={tip.y} r="3.5" fill="currentColor" />
      <line
        x1={-x}
        x2={x}
        y1={y}
        y2={y}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g
        className="fill-foreground font-semibold"
        textAnchor="middle"
        fontSize="16"
      >
        <text x="-12" y={y / 2 + 4}>
          r
        </text>
        <text x={tip.x / 2 - 13} y={tip.y / 2 + (n === 3 ? 11 : -5)}>
          R
        </text>
        <text x={x > 39 ? -x / 2 : 0} y={x > 39 ? y - 10 : 115}>
          s
        </text>
      </g>
    </svg>
  )
}

export default memo(Diagram)
