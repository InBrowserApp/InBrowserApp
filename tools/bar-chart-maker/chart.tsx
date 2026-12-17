import { useLayoutEffect, useRef, type Ref } from "react"
import type { Chart } from "./core/bars"

function Fit({
  text,
  width,
  x,
  y,
  heading = false,
  end = false,
}: {
  text: string
  width: number
  x: number
  y: number
  heading?: boolean
  end?: boolean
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
      textAnchor={heading ? "middle" : end ? "end" : "start"}
      fontWeight={heading ? 700 : 500}
      fontSize={heading ? 28 : 23}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
export function Bars({
  chart,
  title,
  label,
  svg,
}: {
  chart: Chart
  title: string
  label: string
  svg: Ref<SVGSVGElement>
}) {
  const top = title ? 62 : 12
  const height = top + chart.rows.length * 72 + 12
  const zero = 24 + chart.zero * 552
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={title || label}
      width="600"
      height={height}
      viewBox={`0 0 600 ${height}`}
      direction="ltr"
      fontFamily="sans-serif"
      fill="#172033"
      className="mx-auto h-auto w-full rounded-lg border"
    >
      <desc>
        {chart.rows.map((r) => r.label + " · " + r.amount).join("\n")}
      </desc>
      <rect width="600" height={height} fill="white" />
      {title && <Fit text={title} x={300} y={42} width={552} heading />}
      {chart.rows.map(({ label, amount, ratio }, i) => {
        const y = top + i * 72
        const valueWidth = Math.min(225, amount.length * 14 + 12)
        return (
          <g key={i}>
            <Fit text={label} x={24} y={y + 24} width={536 - valueWidth} />
            <Fit text={amount} x={576} y={y + 24} width={valueWidth} end />
            <rect x={24} y={y + 36} width={552} height={22} fill="#edf1f7" />
            <rect
              x={zero + Math.min(0, ratio) * 552}
              y={y + 36}
              width={Math.abs(ratio) * 552}
              height={22}
              fill={ratio < 0 ? "#c2410c" : "#2563eb"}
            />
            <line
              x1={zero}
              x2={zero}
              y1={y + 32}
              y2={y + 62}
              stroke="#334155"
              strokeWidth={2}
            />
          </g>
        )
      })}
    </svg>
  )
}
