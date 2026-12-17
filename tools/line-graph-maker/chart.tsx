import { useLayoutEffect, useRef, type Ref } from "react"
import type { Chart } from "./core/lines"

const colors = ["#1d4ed8", "#c2410c", "#047857", "#7e22ce"]

function Marker({ i }: { i: number }) {
  if (i === 0) return <circle r="6" />
  if (i === 1) return <rect x="-5" y="-5" width="10" height="10" />
  if (i === 2) return <path d="M0 -7L7 6H-7Z" />
  return <path d="M0 -7L7 0L0 7L-7 0Z" />
}

function Fit({
  text,
  x,
  y,
  width,
  anchor = "middle",
  heading = false,
}: {
  text: string
  x: number
  y: number
  width: number
  anchor?: "start" | "middle" | "end"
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
      textAnchor={anchor}
      lengthAdjust="spacingAndGlyphs"
      fontSize={heading ? 29 : 21}
      fontWeight={heading ? 700 : 500}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

export function Lines({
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
  const { series, ticks, labels, xName } = chart
  const top = (title ? 112 : 64) + (series.length > 2 ? 38 : 0)
  const height = top + 414
  const left = Math.min(
    216,
    Math.max(64, ...ticks.map((t) => t.text.length * 13 + 24))
  )
  const spacing = (660 - left) / (labels.length - 1)
  const x = (i: number) => left + spacing * i
  const y = (ratio: number) => top + ratio * 310
  const count = Math.min(
    labels.length,
    labels.some((s) => s.length > 6) ? 4 : 6
  )
  const legendWidth = series.length === 1 ? 660 : 330
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={title || label}
      width="720"
      height={height}
      viewBox={`0 0 720 ${height}`}
      direction="ltr"
      fontFamily="sans-serif"
      fill="#172033"
      className="mx-auto h-auto w-full rounded-lg border"
    >
      <desc>
        {[
          [xName, ...series.map((s) => s.name)].join(" · "),
          ...labels.map((l, i) =>
            [l, ...series.map((s) => s.points[i]!.text)].join(" · ")
          ),
        ].join("\n")}
      </desc>
      <rect width="720" height={height} fill="white" />
      {title && <Fit text={title} x={360} y={39} width={660} heading />}
      {series.map((line, i) => (
        <g
          key={i}
          transform={`translate(${48 + (i % 2) * legendWidth} ${(title ? 72 : 24) + Math.floor(i / 2) * 38})`}
        >
          <g stroke={colors[i]} strokeWidth="3" fill="white">
            <line x1="-18" x2="18" />
            <Marker i={i} />
          </g>
          <Fit
            text={line.name}
            x={30}
            y={7}
            width={legendWidth - 62}
            anchor="start"
          />
        </g>
      ))}
      {ticks.map((t) => (
        <g key={t.text}>
          <line
            x1={left}
            x2={660}
            y1={y(t.ratio)}
            y2={y(t.ratio)}
            stroke={t.zero ? "#64748b" : "#d3dce8"}
            strokeWidth="1.5"
          />
          <Fit
            x={left - 14}
            y={y(t.ratio) + 7}
            width={left - 22}
            text={t.text}
            anchor="end"
          />
        </g>
      ))}
      {Array.from({ length: count }, (_, j) => {
        const i = Math.round((j * (labels.length - 1)) / (count - 1))
        return (
          <Fit
            key={i}
            x={x(i)}
            y={top + 345}
            text={labels[i]!}
            width={Math.min(
              104,
              Math.floor((labels.length - 1) / (count - 1)) * spacing - 8
            )}
          />
        )
      })}
      <Fit text={xName} x={(left + 660) / 2} y={top + 388} width={400} />
      {series.map((line, i) => (
        <g key={i} stroke={colors[i]} fill="white" strokeWidth="3">
          <polyline
            points={line.points
              .map((p, j) => x(j) + "," + y(p.ratio))
              .join(" ")}
            strokeLinejoin="round"
            strokeWidth="4"
            fill="none"
          />
          {line.points.map((p, j) => (
            <g
              key={j}
              transform={`translate(${x(j)} ${y(p.ratio)}) scale(${Math.min(1, spacing / 18)})`}
            >
              <title>{labels[j] + " · " + line.name + " · " + p.text}</title>
              <Marker i={i} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}
