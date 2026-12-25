import { useLayoutEffect, useRef, type Ref } from "react"
import type { Chart } from "./core/radar"

const colors = ["#1d4ed8", "#c2410c", "#047857"]

function Marker({ i }: { i: number }) {
  if (i === 0) return <circle r="6" />
  if (i === 1) return <rect x="-5" y="-5" width="10" height="10" />
  return <path d="M0 -7L7 6H-7Z" />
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

export function Radar({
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
  const cy = title ? 350 : 302
  const height = cy + 260
  const radius = 205
  const spokes = labels.map((_, i) => {
    const angle = (2 * Math.PI * i) / labels.length
    return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) }
  })
  const position = (axis: number, ratio: number) => {
    const { x, y } = spokes[axis]!
    return `${x * ratio},${y * ratio}`
  }
  const legendWidth = 660 / series.length
  return (
    <svg
      ref={svg}
      role="img"
      aria-label={title || label}
      width="760"
      height={height}
      viewBox={`0 0 760 ${height}`}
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
      <rect width="760" height={height} fill="white" />
      {title && <Fit text={title} x={380} y={40} width={710} heading />}
      {series.map((s, i) => (
        <g
          key={s.name}
          transform={`translate(${380 + (i - series.length / 2) * legendWidth + legendWidth * 0.2} ${cy - 275})`}
        >
          <g stroke={colors[i]} strokeWidth="3" fill="white">
            <line x1="-18" x2="18" />
            <Marker i={i} />
          </g>
          <Fit
            text={s.name}
            x={28}
            y={7}
            width={legendWidth * 0.8 - 34}
            anchor="start"
          />
        </g>
      ))}
      <g transform={`translate(380 ${cy})`}>
        <g fill="none" stroke="#b7c4d6" strokeWidth="1.5">
          {ticks.map((tick, i) => (
            <polygon
              key={tick}
              points={spokes
                .map((_, j) => position(j, (i + 1) / ticks.length))
                .join(" ")}
            />
          ))}
          {spokes.map(({ x, y }, i) => (
            <line key={i} x2={x} y2={y} />
          ))}
        </g>
        {spokes.map(({ x, y }, i) => {
          const center = Math.abs(x) < 1
          const left = x < 0
          return (
            <Fit
              key={i}
              text={labels[i]!}
              x={center ? 0 : x + (left ? -15 : 15)}
              y={y + 7 + (center ? Math.sign(y) * 28 : y * 0.06)}
              anchor={center ? "middle" : left ? "end" : "start"}
              width={center ? 300 : 350 - Math.abs(x)}
            />
          )
        })}
        {series.map(({ name, points }, i) => {
          const positions = points.map(({ ratio }, j) => position(j, ratio))
          return (
            <g
              key={name}
              stroke={colors[i]}
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              <polygon
                fill={colors[i]}
                fillOpacity=".12"
                points={positions.join(" ")}
              />
              {points.map(({ text }, j) => (
                <g
                  key={j}
                  fill="white"
                  transform={`translate(${positions[j]})`}
                >
                  <title>{`${labels[j]} · ${name} · ${text}`}</title>
                  <Marker i={i} />
                </g>
              ))}
            </g>
          )
        })}
        {ticks.map((tick, i) => (
          <text
            key={tick}
            x={-12}
            y={6 - (radius * (i + 1)) / ticks.length}
            textAnchor="end"
            fontSize="17"
            paintOrder="stroke"
            stroke="white"
            strokeWidth="4"
          >
            {tick}
          </text>
        ))}
      </g>
    </svg>
  )
}
