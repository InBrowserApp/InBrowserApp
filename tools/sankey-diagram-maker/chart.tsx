import { useId, useLayoutEffect, useRef, type Ref } from "react"
import { layout, labelWidth, labelHeight } from "./core/layout"
import type { Diagram } from "./core/flows"

function Fit({
  text,
  width,
  x,
  y,
  heading = false,
}: {
  text: string
  width: number
  x: number
  y: number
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
      lengthAdjust="spacingAndGlyphs"
      textAnchor="middle"
      fontWeight={heading ? 700 : 500}
      fontSize={heading ? 25 : 18}
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}
const palette = [
  "#2563eb",
  "#0f766e",
  "#9333ea",
  "#0284c7",
  "#d97706",
  "#059669",
  "#db2777",
  "#4f46e5",
]
const color = (id: number) => palette[id % palette.length]

export function Sankey({
  chart,
  title,
  zoomed,
  svg,
  alt,
}: {
  chart: Diagram
  title: string
  zoomed: boolean
  svg: Ref<SVGSVGElement>
  alt: string
}) {
  const id = useId()
  const { width, height, bands, boxes } = layout(chart)
  const top = title ? 62 : 12
  const fullHeight = height + top + 12
  const { nodes } = chart
  const describe = (b: Diagram["flows"][number]) =>
    [nodes[b.source]!.name, nodes[b.target]!.name, b.label].join(" · ")
  return (
    <div style={{ minWidth: zoomed ? `max(${width}px, 135%)` : undefined }}>
      <svg
        ref={svg}
        role="img"
        aria-label={title || alt}
        direction="ltr"
        width={width}
        height={fullHeight}
        viewBox={`0 0 ${width} ${fullHeight}`}
        fontFamily="sans-serif"
        fill="#172033"
        className="h-auto w-full rounded-lg border"
      >
        <desc>{bands.map(describe).join("\n")}</desc>
        <rect width={width} height={fullHeight} fill="white" />
        {title && (
          <Fit text={title} x={width / 2} y={40} width={width - 48} heading />
        )}
        <g transform={`translate(0 ${top})`}>
          {bands.map((band, i) => {
            const gradient = id + "-band-" + i
            return (
              <g key={i}>
                <defs>
                  <linearGradient
                    id={gradient}
                    gradientUnits="userSpaceOnUse"
                    x1={boxes[band.source]!.x}
                    x2={boxes[band.target]!.x}
                  >
                    <stop offset="0" stopColor={color(band.source)} />
                    <stop offset="1" stopColor={color(band.target)} />
                  </linearGradient>
                </defs>
                <path d={band.d} fill={`url(#${gradient})`} fillOpacity={0.52}>
                  <title>{describe(band)}</title>
                </path>
                {band.guide && (
                  <path
                    d={band.guide}
                    fill="none"
                    stroke={`url(#${gradient})`}
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                  >
                    <title>{describe(band)}</title>
                  </path>
                )}
              </g>
            )
          })}
          {nodes.map((node, i) => {
            const { x, y, height } = boxes[i]!
            const edge =
              node.stage === 0 ? -1 : node.stage === chart.last ? 1 : 0
            const label = x + edge * 82
            return (
              <g key={i}>
                <rect
                  x={x - 9}
                  y={y - Math.max(height, 2) / 2}
                  width={18}
                  height={Math.max(height, 2)}
                  fill={color(i)}
                  rx="2"
                />
                {!edge && (
                  <rect
                    x={x - labelWidth / 2}
                    y={y - labelHeight / 2}
                    width={labelWidth}
                    height={labelHeight}
                    rx="7"
                    fill="white"
                    stroke={color(i)}
                  />
                )}
                <Fit text={node.name} x={label} y={y - 6} width={134} />
                <g fill="#334155" fontVariant="tabular-nums">
                  <Fit
                    text={
                      node.mismatch
                        ? node.incoming + " → " + node.outgoing
                        : node.label
                    }
                    x={label}
                    y={y + 21}
                    width={134}
                  />
                </g>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}
