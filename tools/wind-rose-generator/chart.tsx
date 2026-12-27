import { useLayoutEffect, useRef, type Ref } from "react"
import { frequency, ringCount, type Rose } from "./core/wind"
import type { Messages } from "./client"

const width = 700
const height = 760
const cx = width / 2
const cy = 337
const inner = 54
const ring = 34
const ink = "#172942"
const colors = ["#21897e", "#2447a3", "#c05613"]
function Caption({
  text,
  x,
  y,
  max,
  anchor,
}: {
  text: string
  x: number
  y: number
  max: number
  anchor?: "start"
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [max, text])
  return (
    <text
      ref={ref}
      textAnchor={anchor}
      x={x}
      y={y}
      fontSize={22}
      fontWeight={600}
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

function point(degrees: number, r: number) {
  const angle = (degrees * Math.PI) / 180
  return [cx + r * Math.sin(angle), cy - r * Math.cos(angle)] as const
}

// Radial length, measured from the edge of the calm disk, encodes frequency.
function segment(degrees: number, half: number, start: number, end: number) {
  const a = degrees - half,
    b = degrees + half
  const origin = point(a, start)
  return [
    "M",
    ...origin,
    "L",
    ...point(a, end),
    "A",
    end,
    end,
    0,
    0,
    1,
    ...point(b, end),
    "L",
    ...point(b, start),
    "A",
    start,
    start,
    0,
    0,
    0,
    ...origin,
    "Z",
  ].join(" ")
}

export function Plot({
  svg,
  rose,
  unit,
  title,
  m,
  lang,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  rose: Rose
  unit: string
  title: string
  m: Messages
  lang: string
  zoomed: boolean
}) {
  const { rows, step, count, calm, ranges, calmRange } = rose
  const percent = frequency(lang)
  const radius = (n: number) => inner + (ring * 100 * n) / (step * count)
  const size = 160 / rows.length
  const heading =
    title.replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "").trim() ||
    m.chart
  return (
    <div style={{ minWidth: zoomed ? "max(700px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={m.chart}
        width={width}
        height={height}
        viewBox={[0, 0, width, height].join(" ")}
        className="h-auto w-full rounded-lg border"
        fill={ink}
        fontFamily="sans-serif"
        textAnchor="middle"
        direction="ltr"
      >
        <rect width={width} height={height} fill="white" />
        <Caption x={cx} y={35} text={heading} max={652} />
        <circle cx={cx} cy={cy} r={inner} fill="#f1f5f9" stroke="#94a3b8" />
        {rows.map((row) => {
          const [x1, y1] = point(row.degrees, inner)
          const [x, y] = point(row.degrees, inner + ring * ringCount)
          const [tx, ty] = point(row.degrees, 260)
          let cumulative = 0
          return (
            <g key={row.name}>
              <line
                x1={x1}
                y1={y1}
                x2={x}
                y2={y}
                stroke="#b6c4d6"
                strokeDasharray="6 5"
              />
              <Caption x={tx} y={ty + 7} text={row.name} max={80} />
              {row.bands.map((n, i) => {
                if (!n) return null
                const start = radius(cumulative)
                cumulative += n
                const end = radius(cumulative)
                // Give subpixel bands a hairline without moving their measured endpoints.
                return (
                  <path
                    key={i}
                    d={segment(row.degrees, size, start, end)}
                    stroke={end - start < 1 ? colors[i] : undefined}
                    fill={colors[i]}
                  >
                    <title>
                      {row.name +
                        " · " +
                        ranges[i] +
                        " " +
                        unit +
                        " · " +
                        percent(n, count)}
                    </title>
                  </path>
                )
              })}
            </g>
          )
        })}
        {Array.from({ length: ringCount }, (_, index) => index + 1).map((i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={inner + i * ring}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={1.3}
            strokeOpacity={0.7}
            pointerEvents="none"
            strokeDasharray={i === ringCount ? undefined : "6 4"}
          />
        ))}
        <Caption x={cx} y={cy - 9} max={92} text={m.calm} />
        <Caption x={cx} y={cy + 27} max={88} text={percent(calm, count)} />
        <Caption
          x={174}
          y={649}
          max={316}
          text={m.ring.replace("{step}", percent(step, 100))}
        />
        <Caption
          x={526}
          y={649}
          max={316}
          text={m.count + " · " + count.toLocaleString(lang)}
        />
        <rect x={12} y={668} width={676} height={80} rx={10} fill="#f1f5f9" />
        {ranges.map((range, i) => (
          <g key={i}>
            <rect
              x={28 + 222 * i}
              y={684}
              width={20}
              height={20}
              rx={4}
              fill={colors[i]}
            />
            <Caption
              x={59 + 222 * i}
              y={701}
              text={range}
              max={172}
              anchor="start"
            />
          </g>
        ))}
        <Caption
          x={cx}
          y={738}
          max={624}
          text={
            "v (" +
            unit +
            ")   ·   " +
            m.calm +
            "  \u2066" +
            calmRange +
            "\u2069"
          }
        />
      </svg>
    </div>
  )
}
