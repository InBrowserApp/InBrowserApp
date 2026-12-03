import { useEffect, useRef, useState } from "react"
import type { Ref } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  colors,
  depthTicks,
  fontSize,
  layoutFigure,
  lineHeight,
  reportWidth,
} from "./figure-layout"
import type { FigureProps } from "./figure-layout"

function SvgLines({
  lines,
  x,
  y,
  anchor,
  size = fontSize,
  weight,
  spacing = lineHeight,
}: {
  lines: string[]
  x: number
  y: number
  anchor?: "middle" | "end"
  size?: number
  weight?: number
  spacing?: number
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      style={{ unicodeBidi: "plaintext" }}
    >
      {lines.map((line, index) => (
        <tspan key={index} x={x} dy={index ? spacing : 0}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

function LogSvg({
  log,
  hole,
  unit,
  lang,
  messages: m,
  width,
  svgRef,
  preview,
}: FigureProps & {
  width: number
  svgRef?: Ref<SVGSVGElement>
  preview?: boolean
}) {
  const { layers, samples, depth } = log
  const {
    margin,
    left,
    bandWidth,
    layerLabelX,
    sampleMarkerX,
    sampleLabelX,
    diagramHeight,
    tickFormat,
    value,
    title,
    titleLines,
    headerY,
    headers,
    headerBottom,
    startY,
    y,
    layerLabels,
    sampleLabels,
    height,
  } = layoutFigure({ log, hole, unit, lang, messages: m }, width)

  const drawLabel = (
    label: (typeof layerLabels)[number],
    x: number,
    source: number
  ) => (
    <g>
      <path
        d={`M ${source} ${label.target} L ${x - 4} ${label.center}`}
        fill="none"
        stroke="#64748b"
      />
      <SvgLines lines={label.lines} x={x} y={label.top + fontSize - 1} />
    </g>
  )

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role={preview ? "img" : undefined}
      aria-label={preview ? `${m.figure} · ${title}` : undefined}
      className={preview ? "block h-auto w-full" : undefined}
      fontFamily="system-ui, sans-serif"
      fontSize={fontSize}
      fill="#172334"
    >
      <title>{title}</title>
      <rect width={width} height={height} fill="#fff" />
      <SvgLines
        lines={titleLines}
        x={margin}
        y={31}
        size={22}
        weight={650}
        spacing={26}
      />
      {headers.map((heading) => (
        <SvgLines key={heading.x} {...heading} y={headerY} weight={600} />
      ))}
      <path
        d={`M ${margin} ${headerBottom + 10} H ${width - margin}`}
        stroke="#cbd5e1"
      />
      <rect
        x={left}
        y={startY}
        width={bandWidth}
        height={diagramHeight}
        fill="#f8fafc"
      />
      {depthTicks(depth).map((tick) => (
        <g key={tick}>
          <text
            x={left - 9}
            y={y(tick)}
            textAnchor="end"
            dominantBaseline="middle"
          >
            {tickFormat.format(tick)}
          </text>
          <path d={`M ${left - 6} ${y(tick)} H ${left}`} stroke="#475569" />
        </g>
      ))}
      {layers.map((layer, index) => (
        <g key={layer.top}>
          <rect
            x={left}
            y={y(layer.top)}
            width={bandWidth}
            height={y(layer.bottom) - y(layer.top)}
            fill={colors[index % colors.length]}
            stroke="#475569"
            strokeWidth={0.6}
          >
            <title>
              {value(layer.top)}–{value(layer.bottom)} {unit} ·{" "}
              {layer.description}
            </title>
          </rect>
          {drawLabel(layerLabels[index]!, layerLabelX, left + bandWidth)}
        </g>
      ))}
      <rect
        x={left}
        y={startY}
        width={bandWidth}
        height={diagramHeight}
        fill="none"
        stroke="#475569"
      />
      <path d={`M ${sampleMarkerX} ${startY} V ${y(depth)}`} stroke="#cbd5e1" />
      {sampleLabels.map((label, index) => (
        <g key={index}>
          <circle cx={sampleMarkerX} cy={label.target} r={3} fill="#0e766e">
            <title>
              {value(samples[index]!.depth)} {unit} · {samples[index]!.label}
            </title>
          </circle>
          {drawLabel(label, sampleLabelX, sampleMarkerX + 3)}
        </g>
      ))}
    </svg>
  )
}

export function BoreholeFigure(props: FigureProps) {
  const { hole, messages: m } = props
  const panel = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [width, setWidth] = useState(reportWidth)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const available = Math.floor(entry!.contentRect.width)
      setWidth(
        available > 0 && available < 545
          ? Math.max(available, 260)
          : reportWidth
      )
    })
    observer.observe(panel.current!)
    return () => observer.disconnect()
  }, [])

  function download() {
    const serialized = new XMLSerializer().serializeToString(svg.current!)
    // oxlint-disable-next-line no-control-regex -- XML 1.0 excludes these characters.
    const invalidXml = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g
    const xml = serialized.replace(invalidXml, "")
    const stem = hole.trim().replace(/[\\/:*?"<>|]/g, "-") || "borehole"
    downloadBlob(new Blob([xml], { type: "image/svg+xml" }), `${stem}.svg`)
  }

  return (
    <section className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">{m.figure}</h2>
        <Button size="sm" onClick={download}>
          <Download aria-hidden="true" />
          {m.download}
        </Button>
      </div>
      <div ref={panel} dir="ltr" className="rounded-lg border bg-white">
        <LogSvg
          {...props}
          width={width}
          svgRef={width === reportWidth ? svg : undefined}
          preview
        />
      </div>
      {width !== reportWidth && (
        <div hidden>
          <LogSvg {...props} width={reportWidth} svgRef={svg} />
        </div>
      )}
    </section>
  )
}
