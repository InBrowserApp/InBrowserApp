import { useLayoutEffect, useRef, type Ref } from "react"
import type { Result } from "./core/gini"
import type { Messages } from "./client"

function Caption({
  text,
  x,
  y,
  max,
  vertical = false,
}: {
  text: string
  x: number
  y: number
  max: number
  vertical?: boolean
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const label = ref.current!
    label.removeAttribute("textLength")
    if (label.getComputedTextLength() > max)
      label.setAttribute("textLength", String(max))
  }, [max, text])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      fontSize={20}
      fontWeight={600}
      transform={vertical ? `rotate(-90 ${x} ${y})` : undefined}
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

const width = 640
const left = 110
const bottom = 550
const span = 480
const blue = "#1557b0"

export function LorenzCurve({
  svg,
  result,
  lang,
  m,
  zoomed,
}: {
  svg: Ref<SVGSVGElement>
  result: Result
  lang: string
  m: Messages
  zoomed: boolean
}) {
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const points = result.points.map((p) => [
    left + span * (Number(p.count) / Number(result.count)),
    bottom - span * (Number(p.total) / Number(result.total)),
  ])
  const coordinates = points.map((p) => p.join(",")).join(" ")
  return (
    <div style={{ minWidth: zoomed ? `max(${width}px, 150%)` : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={m.chart}
        width={width}
        height={640}
        viewBox="0 0 640 640"
        className="h-auto w-full rounded-lg border"
        fill="#18243b"
        fontFamily="sans-serif"
        textAnchor="middle"
        fontSize="18"
        direction="ltr"
      >
        <rect width="640" height="640" fill="white" />
        <line x1={34} y1={32} x2={86} y2={32} stroke={blue} strokeWidth={4} />
        <Caption text={m.chart} x={198} y={39} max={206} />
        <line
          x1={326}
          y1={32}
          x2={378}
          y2={32}
          stroke="#45566b"
          strokeWidth={3}
          strokeDasharray="9 6"
        />
        <Caption text={m.equality} x={500} y={39} max={220} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = left + (span * i) / 5
          const y = bottom - (span * i) / 5
          const label = percent.format(i / 5)
          return (
            <g key={i}>
              <path
                d={`M${left} ${y}h${span} M${x} ${bottom}v-${span}`}
                fill="none"
                stroke="#cbd5e1"
              />
              <text x={x} y={580}>
                {label}
              </text>
              <text x={76} y={y + 6}>
                {label}
              </text>
            </g>
          )
        })}
        <Caption text={m.xAxis} max={548} x={350} y={618} />
        <Caption text={m.yAxis} max={490} x={26} y={310} vertical />
        <polygon points={coordinates} fill="#d6e8ff" fillOpacity={0.7} />
        <polyline
          points={coordinates}
          fill="none"
          stroke={blue}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <line
          x1={left}
          y1={bottom}
          x2={left + span}
          y2={bottom - span}
          stroke="#45566b"
          strokeWidth={2}
          strokeDasharray="9 6"
        />
        {points.length <= 31 &&
          points.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4.5}
              fill={blue}
              stroke="white"
              strokeWidth={1.5}
            />
          ))}
      </svg>
    </div>
  )
}
