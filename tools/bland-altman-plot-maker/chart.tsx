import { memo, useLayoutEffect, useRef, type Ref } from "react"
import type { Agreement } from "./core/agreement"
import type { Messages } from "./client"

const left = 152
const top = 174
const width = 540
const bottom = 504
const blue = "#145fb4"
const rust = "#ac431d"

function Caption({
  x,
  y,
  text,
  max,
  vertical = false,
  size = 20,
  anchor,
}: {
  x: number
  y: number
  text: string
  max: number
  vertical?: boolean
  size?: number
  anchor?: "end"
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [text, max])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}
      lengthAdjust="spacingAndGlyphs"
      fontSize={size}
      textAnchor={anchor}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

const teal = "#087360"

function bounds(values: number[]) {
  const low = Math.min(...values)
  const high = Math.max(...values)
  return low === high ? ([low - 1, high + 1] as const) : ([low, high] as const)
}

export const Plot = memo(function Plot({
  svg,
  result,
  m,
  lang,
  title,
  zoomed,
  direction,
}: {
  svg: Ref<SVGSVGElement>
  result: Agreement
  m: Messages
  lang: string
  title: string
  zoomed: boolean
  direction: string
}) {
  const { points, bias, sd, lower, upper, outside } = result
  const heading =
    title.replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "").trim() ||
    m.chart
  const x = bounds(points.map((p) => p.mean))
  const y = bounds([lower, upper, ...points.map((p) => p.difference)])
  const cx = (v: number) => left + width * ((v - x[0]) / (x[1] - x[0]))
  const cy = (v: number) =>
    bottom - (bottom - top) * ((v - y[0]) / (y[1] - y[0]))
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  }).format
  const dense = points.length > 100
  return (
    <div style={{ minWidth: zoomed ? "max(760px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={m.chart}
        width={760}
        height={594}
        viewBox="0 0 760 594"
        className="h-auto w-full rounded-lg border"
        fill="#18243b"
        fontFamily="sans-serif"
        textAnchor="middle"
        direction="ltr"
      >
        <rect width={760} height={594} fill="white" />
        <g fontWeight={600}>
          <Caption x={380} y={39} text={heading} size={24} max={706} />
        </g>
        <line x1={22} x2={58} y1={80} y2={80} stroke={teal} strokeWidth={3} />
        <Caption x={155} y={87} text={m.bias} max={182} />
        <Caption x={132} y={125} text={format(bias)} max={220} />
        {sd > 0 && (
          <>
            <line
              x1={267}
              x2={303}
              y1={80}
              y2={80}
              stroke={rust}
              strokeWidth={3}
              strokeDasharray="8 5"
            />
            <Caption x={457} y={87} text={m.limits} max={286} />
            <Caption
              x={436}
              y={125}
              text={format(lower) + " … " + format(upper)}
              max={332}
            />
          </>
        )}
        <circle cx={636} cy={80} r={6} fill={blue} />
        <Caption x={688} y={87} text={m.pairs} max={84} />
        <Caption x={676} y={125} text={format(points.length)} max={120} />
        {[0, 1, 2, 3, 4].map((i) => {
          const px = left + (width * i) / 4,
            py = bottom - ((bottom - top) * i) / 4
          const tick = (range: typeof x) =>
            format((range[0] * (4 - i) + range[1] * i) / 4)
          return (
            <g key={i}>
              <path
                d={`M${px} ${top}V${bottom} M${left} ${py}h${width}`}
                stroke="#cad5e3"
                fill="none"
              />
              <Caption x={px} y={540} text={tick(x)} max={121} size={18} />
              <Caption
                x={134}
                anchor="end"
                y={py + 6}
                text={tick(y)}
                max={98}
                size={18}
              />
            </g>
          )
        })}
        <Caption
          x={left + width / 2}
          y={578}
          text={m.average + " = \u2066(A + B) / 2\u2069"}
          max={620}
        />
        <Caption
          x={22}
          y={(top + bottom) / 2}
          text={m.direction + " (" + direction + ")"}
          max={bottom - top}
          vertical
        />
        {sd > 0 &&
          [lower, upper].map((v) => (
            <line
              key={v}
              x1={left}
              x2={left + width}
              y1={cy(v)}
              y2={cy(v)}
              stroke={rust}
              strokeWidth={3}
              strokeDasharray="8 5"
            />
          ))}
        <line
          x1={left}
          x2={left + width}
          y1={cy(bias)}
          y2={cy(bias)}
          stroke={teal}
          strokeWidth={3}
        />
        {points.map((p) => (
          <circle
            key={p.line}
            cx={cx(p.mean)}
            cy={cy(p.difference)}
            r={dense ? 3.5 : 6.5}
            fill={blue}
            fillOpacity={dense ? 0.72 : 1}
            stroke={dense ? "none" : "white"}
            strokeWidth={1.5}
          >
            <title>
              {m.line +
                " " +
                format(p.line) +
                " · (" +
                format(p.mean) +
                ", " +
                format(p.difference) +
                ")"}
            </title>
          </circle>
        ))}
        {outside.map((p) => (
          <circle
            key={p.line}
            cx={cx(p.mean)}
            cy={cy(p.difference)}
            r={dense ? 6 : 10}
            stroke={rust}
            fill="none"
            strokeWidth={2}
            pointerEvents="none"
          />
        ))}
      </svg>
    </div>
  )
})
