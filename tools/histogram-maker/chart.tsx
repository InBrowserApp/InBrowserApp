import type { Ref } from "react"
import type { histogram } from "./core/histogram"

export function Chart({
  chart,
  lang,
  label,
  svg,
  summary,
}: {
  chart: ReturnType<typeof histogram>
  lang: string
  label: string
  summary: string
  svg: Ref<SVGSVGElement>
}) {
  const { rows, edges, constant } = chart
  const max = Math.max(...rows.map((r) => r.count))
  const step = Math.ceil(max / 4)
  const lines = Math.ceil(max / step)
  const width = 480 / rows.length
  const longest = Math.max(...edges.map((text) => text.length))
  const wide = longest > 4
  const intervals = longest > 7 ? 1 : wide ? 2 : 6
  const stride = Math.ceil(rows.length / intervals)
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={label}
      width="600"
      height="316"
      viewBox="0 0 600 316"
      direction="ltr"
      fontFamily="sans-serif"
      fontSize="20"
      fill="#1e293b"
      className="h-auto w-full rounded-lg border"
    >
      <desc>{summary}</desc>
      <rect width="600" height="316" fill="white" />
      {Array.from({ length: lines + 1 }, (_, i) => {
        const y = 258 - (i * 228) / lines
        return (
          <g key={i}>
            <path d={`M76 ${y}h480`} stroke="#cbd5e1" />
            <text x="66" y={y + 7} textAnchor="end">
              {(i * step).toLocaleString(lang, { useGrouping: false })}
            </text>
          </g>
        )
      })}
      {rows.map(({ frequency, count, interval }, i) => {
        const height = (count * 228) / (lines * step)
        return (
          <rect
            key={interval}
            x={76 + i * width}
            y={258 - height}
            width={width}
            height={height}
            fill="#3b82f6"
            stroke="#1e40af"
            strokeWidth="1.5"
          >
            <title>{interval + " · " + frequency}</title>
          </rect>
        )
      })}
      {constant ? (
        <text x="316" y="292" textAnchor="middle">
          {edges[0]}
        </text>
      ) : (
        edges.map((text, i) => {
          const last = i === rows.length
          if (i && !last && (i % stride || rows.length - i < stride))
            return null
          return (
            <text
              key={i}
              x={76 + i * width}
              y="292"
              textAnchor={
                wide ? (last ? "end" : i === 0 ? "start" : "middle") : "middle"
              }
            >
              {text}
            </text>
          )
        })
      )}
    </svg>
  )
}
