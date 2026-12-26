import { useLayoutEffect, useRef, type Ref } from "react"
import type { Chart } from "./core/scatter"

function Caption({
  text,
  width,
  x,
  y,
  size = 18,
  anchor = "middle",
}: {
  text: string
  width: number
  x: number
  y: number
  size?: number
  anchor?: "middle" | "start" | "end"
}) {
  const node = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const el = node.current!
    el.removeAttribute("textLength")
    if (el.getComputedTextLength() > width)
      el.setAttribute("textLength", String(width))
  }, [text, width])
  return (
    <text
      ref={node}
      x={x}
      y={y}
      fontSize={size}
      fontWeight={size > 18 ? 600 : 400}
      textAnchor={anchor}
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
const marks = [
  { fill: "#1d4ed8", d: "M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" },
  { fill: "#c2410c", d: "M0 -9L8 6H-8Z" },
  { fill: "#047857", d: "M-6 -6H6V6H-6Z" },
  { fill: "#7e22ce", d: "M0 -9L8 0L0 9L-8 0Z" },
]
function Mark({
  group,
  x,
  y,
  text,
}: {
  group: number
  x: number
  y: number
  text?: string
}) {
  return (
    <path
      {...marks[group]}
      transform={`translate(${x} ${y})`}
      fillOpacity={0.85}
      stroke="white"
      strokeWidth={1}
    >
      {text && <title>{text}</title>}
    </path>
  )
}
export function Scatter({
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
  const { x, y, groups, points } = chart
  const left = 62 + Math.max(...y.ticks.map((t) => t.text.length)) * 10
  const right =
    660 -
    Math.max(
      28,
      Math.min(74, Math.max(...x.ticks.map((t) => t.text.length)) * 5)
    )
  const top = (title ? 68 : 30) + Math.ceil(groups.length / 2) * 32
  const bottom = top + 340
  const height = bottom + 82
  const cx = (n: number) => left + (right - left) * n
  const cy = (n: number) => bottom - 340 * n
  const mid = cy(0.5)
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={title || label}
      width="660"
      height={height}
      viewBox={`0 0 660 ${height}`}
      direction="ltr"
      fontFamily="sans-serif"
      fill="#172033"
      className="h-auto w-full rounded-lg border"
    >
      <desc>{points.map((p) => p.text).join("\n")}</desc>
      <rect width="660" height={height} fill="white" />
      {title && <Caption text={title} width={616} x={330} y={34} size={24} />}
      {groups.map((name, i) => {
        const xPos = groups.length === 1 ? 200 : 50 + (i % 2) * 302
        const yPos = (title ? 64 : 26) + Math.floor(i / 2) * 32
        return (
          <g key={name}>
            <Mark group={i} x={xPos} y={yPos - 6} />
            <Caption
              text={name}
              width={264}
              x={xPos + 16}
              y={yPos}
              anchor="start"
            />
          </g>
        )
      })}
      {x.ticks.map((t) => (
        <g key={t.text}>
          <line
            x1={cx(t.ratio)}
            x2={cx(t.ratio)}
            y1={top}
            y2={bottom}
            stroke={t.zero ? "#94a3b8" : "#dbe3ec"}
          />
          <Caption
            text={t.text}
            width={Math.min(
              2 * (660 - right) - 6,
              (right - left) / (x.ticks.length - 1) - 6
            )}
            x={cx(t.ratio)}
            y={bottom + 30}
          />
        </g>
      ))}
      {y.ticks.map((t) => (
        <g key={t.text}>
          <line
            x1={left}
            x2={right}
            y1={cy(t.ratio)}
            y2={cy(t.ratio)}
            stroke={t.zero ? "#94a3b8" : "#dbe3ec"}
          />
          <Caption
            text={t.text}
            width={left - 49}
            x={left - 14}
            y={cy(t.ratio) + 6}
            anchor="end"
          />
        </g>
      ))}
      <path
        d={`M${left} ${top}V${bottom}H${right}`}
        stroke="#475569"
        fill="none"
        strokeWidth={1.5}
      />
      <Caption text={x.name} width={600} x={330} y={bottom + 64} size={20} />
      <g transform={`translate(24 ${mid}) rotate(-90)`}>
        <Caption text={y.name} width={340} x={0} y={0} size={20} />
      </g>
      {points.map((p, i) => (
        <Mark key={i} group={p.group} x={cx(p.x)} y={cy(p.y)} text={p.text} />
      ))}
    </svg>
  )
}
