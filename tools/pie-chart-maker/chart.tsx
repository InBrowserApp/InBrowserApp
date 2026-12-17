import { useLayoutEffect, useRef, type Ref } from "react"
import type { Chart } from "./core/pie"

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
      textAnchor={heading ? "middle" : "start"}
      fontWeight={heading ? 700 : 500}
      fontSize={heading ? 26 : 20}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
export function Pie({
  chart,
  title,
  donut,
  label,
  svg,
}: {
  chart: Chart
  title: string
  donut: boolean
  label: string
  svg: Ref<SVGSVGElement>
}) {
  const { rows } = chart
  const cy = title ? 218 : 176
  const stacked = rows.some((row) => Array.from(row.label).length > 16)
  const rowHeight = stacked ? 62 : 36
  const height = cy + 196 + rows.length * rowHeight
  const radius = donut ? 120 : 80
  const length = 2 * Math.PI * radius
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={label}
      width="540"
      height={height}
      viewBox={`0 0 540 ${height}`}
      direction="ltr"
      fontFamily="sans-serif"
      fontSize="20"
      fill="#172033"
      className="mx-auto h-auto w-full max-w-[25rem] rounded-lg border"
    >
      <desc>
        {rows.map((r) => [r.label, r.amount, r.share].join(" · ")).join("\n")}
      </desc>
      <rect width="540" height={height} fill="white" />
      {title && <Fit text={title} x={270} y={36} width={498} heading />}
      <g transform={`translate(270 ${cy})`}>
        {rows.map(
          ({ ratio, start, color, label, share }, i) =>
            ratio > 0 && (
              <circle
                key={i}
                fill="none"
                r={radius}
                strokeWidth={donut ? 80 : 160}
                stroke={color}
                strokeDasharray={`${length * ratio} ${length}`}
                transform={`rotate(${360 * start - 90})`}
              >
                <title>{label + " · " + share}</title>
              </circle>
            )
        )}
        {rows.map(({ ratio, start, share }, i) => {
          if (ratio < 0.1) return null
          const angle = (start + ratio / 2) * 2 * Math.PI
          const distance = donut ? 120 : ratio === 1 ? 0 : 104
          return (
            <text
              key={i}
              textAnchor="middle"
              x={distance * Math.sin(angle)}
              y={7 - distance * Math.cos(angle)}
              fill="white"
              fontWeight="bold"
              fontSize={ratio < 0.14 ? 16 : 19}
            >
              {share}
            </text>
          )
        })}
      </g>
      {rows.map(({ color, label, amount, share }, i) => {
        const y = cy + 197 + i * rowHeight
        const valueY = stacked ? y + 24 : y
        return (
          <g key={i}>
            <rect
              x="18"
              y={y - 16}
              width="17"
              height="17"
              rx="4"
              fill={color}
            />
            <Fit text={label} x={46} y={y} width={stacked ? 476 : 192} />
            <text
              x={stacked ? 46 : 415}
              y={valueY}
              textAnchor={stacked ? "start" : "end"}
              fontSize={amount.length > 13 ? 15 : 19}
            >
              {amount}
            </text>
            <text x={522} y={valueY} textAnchor="end" fontWeight="bold">
              {share}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
