import { memo, useLayoutEffect, useRef, type Ref } from "react"
import type { Comparison } from "./core/quantiles"
import type { Messages } from "./client"

const left = 168
const top = 112
const side = 480
const bottom = top + side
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

export const Plot = memo(function Plot({
  svg,
  result,
  two,
  m,
  lang,
  title,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  result: Comparison
  two: boolean
  m: Messages
  lang: string
  title: string
  zoomed: boolean
}) {
  const { points, line, x, y } = result
  const label = two ? m.comparison : m.chart
  const heading =
    title.replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "").trim() || label
  const cx = (v: number) => left + side * ((v - x[0]) / (x[1] - x[0]))
  const cy = (v: number) => bottom - side * ((v - y[0]) / (y[1] - y[0]))
  const tick = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 6,
    useGrouping: false,
  })
  const short = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const detailed = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  })
  const dense = points.length > 100
  return (
    <div style={{ minWidth: zoomed ? "max(720px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={label}
        width={720}
        height={704}
        viewBox="0 0 720 704"
        className="h-auto w-full rounded-lg border"
        fill="#18243b"
        fontFamily="sans-serif"
        textAnchor="middle"
        direction="ltr"
      >
        <rect width={720} height={704} fill="white" />
        <g fontWeight={600}>
          <Caption x={360} y={36} text={heading} size={24} max={660} />
        </g>
        <circle cx={line ? 65 : 260} cy={75} r={7} fill={blue} />
        <Caption
          x={line ? 211 : 398}
          y={82}
          text={m.pairs + " · " + short.format(points.length)}
          max={240}
        />
        {line && (
          <>
            <line
              x1={367}
              x2={415}
              y1={75}
              y2={75}
              stroke={rust}
              strokeWidth={3}
              strokeDasharray="8 5"
            />
            <Caption
              x={554}
              y={82}
              text={two ? m.identity + " (y = x)" : m.quartiles}
              max={254}
            />
          </>
        )}
        {[0, 1, 2, 3, 4].map((i) => {
          const px = left + (side * i) / 4
          const py = bottom - (side * i) / 4
          const value = (range: Comparison["x"]) =>
            (range[0] * (4 - i) + range[1] * i) / 4
          const horizontal = two
            ? tick.format(value(x))
            : short.format(i === 2 ? 0 : value(x))
          return (
            <g key={i}>
              <path
                d={`M${px} ${top}v${side} M${left} ${py}h${side}`}
                stroke="#cad5e3"
                fill="none"
              />
              <Caption x={px} y={632} text={horizontal} max={110} size={18} />
              <Caption
                x={148}
                anchor="end"
                y={py + 6}
                text={tick.format(value(y))}
                max={104}
                size={18}
              />
            </g>
          )
        })}
        <Caption
          x={left + side / 2}
          y={678}
          text={two ? m.a : m.theoretical + " (Z)"}
          max={576}
        />
        <Caption
          x={26}
          y={top + side / 2}
          text={two ? m.b : m.a}
          max={side}
          vertical
        />
        {line && (
          <line
            x1={cx(line[0])}
            y1={cy(line[1])}
            x2={cx(line[2])}
            y2={cy(line[3])}
            stroke={rust}
            strokeWidth={3}
            strokeDasharray="8 5"
          />
        )}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={cx(p.x)}
            cy={cy(p.y)}
            r={dense ? 3.5 : 6.5}
            fill={blue}
            fillOpacity={dense ? 0.72 : 1}
            stroke={dense ? "none" : "white"}
            strokeWidth={1.5}
          >
            <title>
              {short.format(i + 1) +
                " · (" +
                detailed.format(p.x) +
                ", " +
                detailed.format(p.y) +
                ")"}
            </title>
          </circle>
        ))}
      </svg>
    </div>
  )
})
