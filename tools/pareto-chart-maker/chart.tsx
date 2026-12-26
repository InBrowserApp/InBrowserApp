import { useLayoutEffect, useRef, type Ref } from "react"
import type { Messages } from "./client"
import type { Chart } from "./core/pareto"

function Fit({
  text,
  width,
  x,
  y,
  heading = false,
  legend = false,
}: {
  text: string
  width: number
  x: number
  y: number
  heading?: boolean
  legend?: boolean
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
      textAnchor={legend ? "start" : "middle"}
      fontWeight={heading ? 700 : 500}
      fontSize={heading ? 25 : 18}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
export function Pareto({
  chart,
  title,
  messages: m,
  lang,
  svg,
}: {
  chart: Chart
  title: string
  messages: Messages
  lang: string
  svg: Ref<SVGSVGElement>
}) {
  const { rows } = chart
  const wide = rows.some(
    (row) => row.amount.length > 12 || Array.from(row.label).length > 20
  )
  const plot = Math.max(516, rows.length * (wide ? 208 : 108))
  const width = plot + 100
  const top = title ? 104 : 62
  const bottom = top + 280
  const step = plot / rows.length
  const x = (index: number) => 24 + step * (index + 0.5)
  const y = (fraction: number) => bottom - 280 * fraction
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const points = rows.map((r, i) => x(i) + "," + y(r.cumulative)).join(" ")
  return (
    <div style={{ minWidth: width > 640 ? width * 0.75 : 0 }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title || m.chart}
        width={width}
        height={bottom + 74}
        viewBox={`0 0 ${width} ${bottom + 74}`}
        direction="ltr"
        fontFamily="sans-serif"
        fill="#172033"
        className="h-auto w-full rounded-lg border"
      >
        <desc>
          {rows.map((r) => [r.label, r.amount, r.share].join(" · ")).join("\n")}
        </desc>
        <rect width={width} height={bottom + 74} fill="white" />
        {title && (
          <Fit text={title} x={width / 2} y={33} width={width - 44} heading />
        )}
        <g fill="#1d4ed8">
          <rect x={width / 4 - 53} y={top - 45} width="14" height="14" rx="2" />
          <Fit
            text={m.value}
            legend
            x={width / 4 - 30}
            y={top - 31}
            width={150}
          />
        </g>
        <g fill="#9a3412">
          <line
            x1={width * 0.75 - 105}
            x2={width * 0.75 - 79}
            y1={top - 38}
            y2={top - 38}
            stroke="#c2410c"
            strokeWidth={3}
          />
          <circle cx={width * 0.75 - 92} cy={top - 38} r={5} />
          <Fit
            text={m.cumulative}
            legend
            x={width * 0.75 - 69}
            y={top - 31}
            width={215}
          />
        </g>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <line
              x1={24}
              x2={24 + plot}
              y1={y(i / 5)}
              y2={y(i / 5)}
              stroke={i ? "#e2e8f0" : "#64748b"}
            />
            <text
              x={plot + 34}
              y={y(i / 5) + 5}
              fontSize="17"
              fill="#9a3412"
              fontWeight={i === 4 ? 700 : 500}
            >
              {percent.format(i / 5)}
            </text>
          </g>
        ))}
        {rows.map((row, i) => {
          const bar = Math.min(116, step * 0.7)
          return (
            <g key={i}>
              <rect
                x={x(i) - bar / 2}
                y={y(row.height)}
                width={bar}
                height={280 * row.height}
                fill="#2563eb"
                rx="3"
              />
              <Fit text={row.label} x={x(i)} y={bottom + 25} width={step - 8} />
              <g fill="#1d4ed8">
                <Fit
                  text={row.amount}
                  x={x(i)}
                  y={bottom + 51}
                  width={step - 8}
                />
              </g>
            </g>
          )
        })}
        <line
          x1={24}
          x2={24 + plot}
          y1={y(0.8)}
          y2={y(0.8)}
          stroke="#64748b"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <polyline points={points} stroke="white" strokeWidth="6" fill="none" />
        <polyline
          points={points}
          stroke="#c2410c"
          strokeWidth="3"
          fill="none"
        />
        {rows.map((row, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={y(row.cumulative)}
            r="6"
            fill="#c2410c"
            stroke="white"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  )
}
