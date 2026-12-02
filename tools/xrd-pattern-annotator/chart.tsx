import { useMemo, type RefObject } from "react"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { nearestIndex, type Annotation, type Point } from "./core/pattern"
import {
  frame,
  layoutPattern,
  plotHeight,
  plotWidth,
  positionLabels,
} from "./core/plot"

export function downloadChart(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.querySelector("[data-selection]")?.remove()
  const height = Number(copy.getAttribute("viewBox")!.split(" ").at(-1))
  copy.setAttribute("width", String(plotWidth * 2))
  copy.setAttribute("height", String(height * 2))
  const markup = new XMLSerializer().serializeToString(copy)
  downloadBlob(
    new Blob([markup], { type: "image/svg+xml;charset=utf-8" }),
    "xrd-pattern.svg"
  )
}

export function Chart({
  svgRef,
  points,
  annotations,
  selected,
  lang,
  label,
  intensity,
  onSelect,
}: {
  svgRef: RefObject<SVGSVGElement | null>
  points: readonly Point[]
  annotations: readonly Annotation[]
  selected: number | null
  lang: string
  label: string
  intensity: string
  onSelect: (index: number) => void
}) {
  const layout = useMemo(() => layoutPattern(points), [points])
  const { labels: marked, offset } = useMemo(
    () => positionLabels(points, annotations, layout),
    [points, annotations, layout]
  )
  const xFormat = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
  const yFormat = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 3,
    notation: "compact",
  })
  const current = selected === null ? null : layout.project(points[selected]!)

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      lang={lang}
      viewBox={`0 0 ${plotWidth} ${plotHeight + offset}`}
      className="block h-auto w-full select-none"
      onPointerUp={(event) => {
        if (event.button !== 0) return
        const { left, top, width, height } =
          event.currentTarget.getBoundingClientRect()
        const x = (plotWidth * (event.clientX - left)) / width
        const y =
          ((plotHeight + offset) * (event.clientY - top)) / height - offset
        if (
          x >= frame.left &&
          x <= frame.right &&
          y >= frame.top &&
          y <= frame.bottom
        ) {
          onSelect(nearestIndex(points, layout.angleAt(x)))
        }
      }}
    >
      <title>{label}</title>
      <rect
        width={plotWidth}
        height={plotHeight + offset}
        fill="#ffffff"
        className="dark:fill-neutral-950"
      />
      <g transform={`translate(0 ${offset})`}>
        <g
          stroke="#e4e4e7"
          className="dark:stroke-neutral-800"
          vectorEffect="non-scaling-stroke"
        >
          {layout.yTicks.map(({ y }, index) => (
            <line key={index} x1={frame.left} y1={y} x2={frame.right} y2={y} />
          ))}
          <path
            d={`M${frame.left} ${frame.top} V${frame.bottom} H${frame.right}`}
            fill="none"
          />
        </g>
        <g
          fill="#52525b"
          className="text-[19px] sm:text-[15px] dark:fill-neutral-300"
          fontSize="15"
          fontFamily="system-ui, sans-serif"
          direction="ltr"
        >
          {layout.yTicks.map(({ y, value }, index) => (
            <text key={index} x={frame.left - 9} y={y + 5} textAnchor="end">
              {yFormat.format(value)}
            </text>
          ))}
          {layout.xTicks.map(({ x, value }, index) => (
            <text key={index} x={x} y={frame.bottom + 20} textAnchor="middle">
              {xFormat.format(value)}
            </text>
          ))}
          <text
            x={(frame.left + frame.right) / 2}
            y={plotHeight - 10}
            textAnchor="middle"
          >
            2θ (°)
          </text>
          <text
            transform={`translate(17 ${(frame.top + frame.bottom) / 2}) rotate(-90)`}
            textAnchor="middle"
            unicodeBidi="plaintext"
          >
            {intensity}
          </text>
        </g>
        <path
          data-pattern-curve
          d={layout.path}
          fill="none"
          stroke="#6d28d9"
          className="dark:stroke-violet-300"
          strokeWidth="1.7"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {marked.map(({ index, text, x, y, point, compressed }) => (
          <g key={index} data-peak={index}>
            <path
              d={`M${x} ${y + 3} L${point.x} ${point.y}`}
              stroke="#7c3aed"
              className="dark:stroke-violet-300"
              vectorEffect="non-scaling-stroke"
              opacity="0.65"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="3"
              fill="#7c3aed"
              className="dark:fill-violet-300"
            />
            <text
              x={x}
              y={y}
              fill="#5b21b6"
              className="text-[18px] sm:text-[15px] dark:fill-violet-200"
              textAnchor="middle"
              unicodeBidi="plaintext"
              fontSize="15"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
              textLength={compressed ? 210 : undefined}
              lengthAdjust={compressed ? "spacingAndGlyphs" : undefined}
            >
              {text}
            </text>
          </g>
        ))}
        {current && (
          <g
            data-selection
            fill="none"
            stroke="#0f766e"
            className="dark:stroke-teal-300"
          >
            <line
              x1={current.x}
              x2={current.x}
              y1={current.y + 6}
              y2={frame.bottom}
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={current.x} cy={current.y} r="5" strokeWidth="2" />
          </g>
        )}
        <rect
          x={frame.left}
          y={frame.top}
          width={frame.right - frame.left}
          height={frame.bottom - frame.top}
          fill="transparent"
          className="cursor-crosshair"
        />
      </g>
    </svg>
  )
}
