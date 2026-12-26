import { useLayoutEffect, useRef, type Ref } from "react"
import type { Messages } from "./client"
import type { Chart } from "./core/funnel"

function Fit({
  text,
  width,
  x,
  y,
  heading = false,
}: {
  text: string
  width: number
  x: number
  y: number
  heading?: boolean
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > width)
      node.setAttribute("textLength", String(width))
  }, [text, width])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      lengthAdjust="spacingAndGlyphs"
      textAnchor="middle"
      fontWeight={heading ? 700 : 500}
      fontSize={heading ? 25 : 18}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
const width = 828
const center = 380
const half = 172

export function Funnel({
  chart,
  title,
  zoomed,
  svg,
  messages: m,
}: {
  chart: Chart
  title: string
  zoomed: boolean
  svg: Ref<SVGSVGElement>
  messages: Messages
}) {
  const { rows } = chart
  const top = title ? 102 : 54
  const height = top + rows.length * 76
  return (
    <div style={{ minWidth: zoomed ? `max(${width}px, 135%)` : undefined }}>
      <svg
        ref={svg}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title || m.chart}
        direction="ltr"
        fontFamily="sans-serif"
        fill="#172033"
        className="h-auto w-full rounded-lg border"
      >
        <desc>
          {rows
            .map((row) => [row.name, row.count, row.first].join(" · "))
            .join("\n")}
        </desc>
        <rect width={width} height={height} fill="white" />
        {title && (
          <Fit text={title} x={width / 2} y={39} width={width - 52} heading />
        )}
        <g fill="#475569">
          <Fit text={m.stage} x={105} y={top - 24} width={180} />
          <Fit text={m.count} x={633} y={top - 24} width={141} />
          <Fit text={m.first} x={759} y={top - 24} width={107} />
        </g>
        <line
          x1={16}
          x2={width - 16}
          y1={top - 12}
          y2={top - 12}
          stroke="#cbd5e1"
        />
        {rows.map((row, i) => {
          const y = top + i * 76
          const size = half * row.share
          const previous = rows[i - 1]
          const hue = Math.round(224 - (54 * i) / (rows.length - 1))
          const color = `hsl(${hue}, 72%, 33%)`
          return (
            <g key={i}>
              {previous && (
                <path
                  d={`M${center - half * previous.share} ${y - 20} H${center + half * previous.share} L${center + size} ${y} H${center - size} Z`}
                  fill={color}
                  fillOpacity={0.16}
                />
              )}
              <rect
                x={center - size}
                y={y}
                width={size * 2}
                height={56}
                fill={color}
              />
              {size > 0 && size < 0.5 && (
                <line
                  x1={center}
                  x2={center}
                  y1={y}
                  y2={y + 56}
                  stroke={color}
                  strokeWidth={1.5}
                />
              )}
              <Fit text={row.name} x={105} y={y + 34} width={180} />
              <Fit text={row.count} x={633} y={y + 34} width={141} />
              <g fill="#164e63">
                <Fit text={row.first} x={759} y={y + 34} width={107} />
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
