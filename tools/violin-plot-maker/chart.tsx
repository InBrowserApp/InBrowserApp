import { useMemo, useLayoutEffect, useRef, type Ref } from "react"
import { density, type Group } from "./core/plot"
import type { Messages } from "./client"

function Caption({
  x,
  y,
  text,
  max,
  size = 19,
}: {
  x: number
  y: number
  text: string
  max: number
  size?: number
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > max)
      node.setAttribute("textLength", String(max))
  }, [text, max])
  return (
    <text ref={ref} x={x} y={y} lengthAdjust="spacingAndGlyphs" fontSize={size}>
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

const palette = [
  "#136ab5",
  "#b55215",
  "#008174",
  "#8245ac",
  "#b53368",
  "#576324",
]

export function Plot({
  svg,
  groups,
  factor,
  show,
  title,
  format,
  number,
  zoomed,
  m,
}: {
  svg: Ref<SVGSVGElement>
  groups: Group[]
  factor: number
  show: boolean
  title: string
  format: (v: number) => string
  number: (n: number) => string
  zoomed: boolean
  m: Messages
}) {
  const curves = useMemo(
    () => groups.map((g) => density(g, factor)),
    [groups, factor]
  )
  const low = Math.min(...groups.map((g) => g.min))
  const high = Math.max(...groups.map((g) => g.max))
  const y = (v: number) =>
    low === high ? 286 : 476 - 380 * ((v - low) / (high - low))
  const ticks =
    low === high
      ? [low]
      : [0, 0.25, 0.5, 0.75, 1].map((t) => low + (high - low) * t)
  const w = Math.max(700, 160 + groups.length * 132)
  const slot = (w - 160) / groups.length
  const half = Math.min(82, slot * 0.4)
  return (
    <div style={{ minWidth: zoomed ? "max(" + w + "px, 150%)" : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title}
        width={w}
        height={574}
        viewBox={"0 0 " + w + " 574"}
        direction="ltr"
        textAnchor="middle"
        fontFamily="sans-serif"
        fill="#142942"
        className="h-auto w-full rounded-lg border"
      >
        <rect width={w} height={574} fill="white" />
        <g fontWeight={600}>
          <Caption text={title} x={w / 2} y={37} size={25} max={w - 64} />
        </g>
        <Caption
          text={m.smoothing + " · \u2066" + number(factor) + "×\u2069"}
          x={w / 2}
          y={66}
          size={17}
          max={w - 64}
        />
        {ticks.map((tick, i) => (
          <g key={i}>
            <line
              x1={137}
              x2={w - 22}
              y1={y(tick)}
              y2={y(tick)}
              stroke="#d6dfe8"
              strokeWidth={1.5}
            />
            <Caption
              x={69}
              y={y(tick) + 6}
              text={format(tick)}
              max={118}
              size={18}
            />
          </g>
        ))}
        {groups.map((g, i) => {
          const x = 137 + (i + 0.5) * slot
          const color = palette[i]
          const levels = curves[i]!
          const side = levels.map((level, j) => ({
            dx: level * half,
            y: y(g.min) + ((y(g.max) - y(g.min)) * j) / (levels.length - 1),
          }))
          const outline = (sign: number) =>
            side.map((p) => (x + sign * p.dx).toFixed(3) + " " + p.y.toFixed(3))
          return (
            <g key={i}>
              {levels.length > 0 && (
                <path
                  d={
                    "M" +
                    outline(1).concat(outline(-1).reverse()).join(" L") +
                    " Z"
                  }
                  stroke={color}
                  strokeWidth={2}
                  fill={color}
                  fillOpacity={0.42}
                  strokeLinejoin="round"
                />
              )}
              {show &&
                g.base > 0 &&
                g.values.map((v, j) => (
                  <circle
                    key={j}
                    cx={x + (j % 2 ? 1 : -1) * (13 + ((j * 7) % 19))}
                    cy={y(v)}
                    r={3}
                    fill="#122c41"
                    fillOpacity={0.68}
                  />
                ))}
              <line
                x1={x}
                x2={x}
                y1={y(g.q1)}
                y2={y(g.q3)}
                stroke="#102d42"
                strokeWidth={9}
                strokeLinecap="round"
              />
              <circle
                cx={x}
                cy={y(g.median)}
                r={6.5}
                stroke="#102d42"
                strokeWidth={3}
                fill="white"
              />
              <g fontWeight={600}>
                <Caption
                  x={x}
                  y={522}
                  text={g.name}
                  max={slot - 14}
                  size={21}
                />
              </g>
              <Caption
                x={x}
                y={550}
                text={"n = " + number(g.count)}
                max={slot - 14}
                size={17}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
