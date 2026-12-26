import { useLayoutEffect, useRef, type Ref } from "react"
import type { Messages } from "./client"
import type { Chart } from "./core/waterfall"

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
const colors = { increase: "#047857", decrease: "#c2410c", total: "#1d4ed8" }

export function Waterfall({
  chart,
  zoomed,
  title,
  messages: m,
  svg,
}: {
  chart: Chart
  zoomed: boolean
  title: string
  messages: Messages
  svg: Ref<SVGSVGElement>
}) {
  const { rows } = chart
  const chars = Math.max(
    ...rows.map((r) =>
      Math.max(Array.from(r.label).length, (r.change ?? r.balance).length)
    )
  )
  const column = Math.min(232, Math.max(108, chars * 9 + 15))
  const plot = Math.max(560, rows.length * column)
  const width = plot + 64
  const step = plot / rows.length
  const bar = Math.min(126, step * 0.71)
  const top = title ? 124 : 78
  const plotHeight = 280
  const bottom = top + plotHeight
  const height = bottom + 82
  const x = (i: number) => 42 + (i + 0.5) * step
  const y = (f: number) => bottom - f * plotHeight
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
            .map((r) => [r.label, r.change ?? "—", r.balance].join(" · "))
            .join("\n")}
        </desc>
        <rect width={width} height={height} fill="white" />
        {title && (
          <Fit text={title} x={width / 2} y={38} width={width - 42} heading />
        )}
        {(["increase", "decrease", "total"] as const).map((key, i) => {
          const center = (width * (i + 0.5)) / 3
          return (
            <g key={key} fill={colors[key]}>
              <rect x={center - 24} y={top - 45} width="48" height="4" rx="2" />
              <Fit
                text={m[key]}
                x={center}
                y={top - 54}
                width={width / 3 - 14}
              />
            </g>
          )
        })}
        <line
          x1="35"
          x2={width - 15}
          y1={y(chart.zero)}
          y2={y(chart.zero)}
          stroke="#64748b"
          strokeWidth="1.5"
        />
        <text x="16" y={y(chart.zero) + 6} fontSize="16">
          0
        </text>
        {rows.map((row, i) => {
          const center = x(i)
          const start = y(row.from)
          const end = y(row.to)
          const color =
            row.change === undefined
              ? colors.total
              : row.direction < 0
                ? colors.decrease
                : row.direction > 0
                  ? colors.increase
                  : "#475569"
          const barHeight = Math.abs(start - end)
          return (
            <g key={i}>
              {i < rows.length - 1 && (
                <line
                  x1={center + bar / 2}
                  x2={x(i + 1) - bar / 2}
                  y1={end}
                  y2={end}
                  stroke="#64748b"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              )}
              <rect
                x={center - bar / 2}
                y={Math.min(start, end)}
                width={bar}
                height={barHeight}
                fill={color}
                rx="2"
              />
              {barHeight < 1 && (
                <path
                  d={`M${center - bar / 2} ${end}h${bar}`}
                  stroke={color}
                  strokeWidth={2}
                />
              )}
              <g
                fill={color}
                stroke="white"
                strokeWidth={4}
                paintOrder="stroke"
              >
                <Fit
                  text={row.change ?? row.balance}
                  x={center}
                  y={end + (row.direction >= 0 ? -9 : 23)}
                  width={step - 8}
                />
              </g>
              <Fit
                text={row.label}
                x={center}
                y={bottom + 58}
                width={step - 8}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
