import { useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Log } from "./log"
import type { Messages } from "./messages"

const width = 760
const startY = 86
const lineHeight = 16
const left = 88
const bandWidth = 68
const layerLabelX = 185
const sampleMarkerX = 532
const sampleLabelX = 560
const colors = ["#d5bc97", "#b2c8b5", "#d9c886", "#aabed2", "#c8b2a1"]

function wrap(text: string, limit: number, measure: (text: string) => number) {
  const pieces = text.replace(/[\t\r\n ]+/g, " ").match(/\S+\s*/gu) ?? []
  const lines: string[] = []
  let line = ""
  for (const piece of pieces) {
    if (line && measure(line + piece.trimEnd()) > limit) {
      lines.push(line.trimEnd())
      line = ""
    }
    for (const char of piece) {
      if (line && measure(line + char) > limit) {
        lines.push(line.trimEnd())
        line = ""
      }
      line += char
    }
  }
  if (line.trim()) lines.push(line.trimEnd())
  return lines
}

type Caption = { target: number; lines: string[] }

function positionLabels(labels: Caption[]) {
  let after = startY
  return labels.map(({ target, lines }) => {
    const height = lines.length * lineHeight
    const top = Math.max(after, target - height / 2)
    after = top + height + 6
    return {
      target,
      lines,
      top,
      center: top + height / 2,
      bottom: top + height,
    }
  })
}

function depthTicks(total: number) {
  const order = 10 ** Math.floor(Math.log10(total / 7))
  if (!order) return [0, total]
  const step = [1, 2, 2.5, 5, 10]
    .map((factor) => factor * order)
    .find((value) => value >= total / 7)!
  const ticks = Array.from(
    { length: Math.ceil(total / step) },
    (_, index) => index * step
  )
  if (total - ticks.at(-1)! < step * 0.3) ticks.pop()
  return [...ticks, total]
}

export function BoreholeFigure({
  log,
  hole,
  unit,
  lang,
  messages: m,
}: {
  log: Log
  hole: string
  unit: "m" | "ft"
  lang: string
  messages: Messages
}) {
  const svg = useRef<SVGSVGElement>(null)
  const { layers, samples, depth } = log
  const diagramHeight = Math.max(356, 32 * layers.length, 28 * samples.length)
  const y = (reading: number) => startY + (reading / depth) * diagramHeight
  const context = document.createElement("canvas").getContext("2d")
  if (context) context.font = "13px system-ui"
  const measure = (text: string) =>
    context?.measureText(text).width ?? text.length * 8
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    notation: depth >= 100_000 || depth < 0.001 ? "engineering" : "standard",
  })
  const layerLabels = positionLabels(
    layers.map((layer) => ({
      target: y(layer.top + (layer.bottom - layer.top) / 2),
      lines: wrap(layer.description, sampleMarkerX - layerLabelX - 20, measure),
    }))
  )
  const sampleLabels = positionLabels(
    samples.map((sample) => ({
      target: y(sample.depth),
      lines: wrap(sample.label, width - sampleLabelX - 21, measure),
    }))
  )
  const height = Math.ceil(
    Math.max(
      y(depth),
      layerLabels.at(-1)?.bottom ?? 0,
      sampleLabels.at(-1)?.bottom ?? 0
    ) + 34
  )
  const title = hole.trim() || m.figure

  function download() {
    if (!svg.current) return
    const serialized = new XMLSerializer().serializeToString(svg.current)
    const stem = hole.trim().replace(/[\\/:*?"<>|]/g, "-") || "borehole"
    downloadBlob(
      new Blob([serialized], { type: "image/svg+xml" }),
      `${stem}.svg`
    )
  }

  const drawLabel = (
    label: ReturnType<typeof positionLabels>[number],
    index: number,
    x: number,
    source: number
  ) => (
    <g key={index}>
      <path
        d={`M ${source} ${label.target} L ${x - 7} ${label.center}`}
        fill="none"
        stroke="#64748b"
      />
      <text x={x} y={label.top + 12} style={{ unicodeBidi: "plaintext" }}>
        {label.lines.map((line, index) => (
          <tspan key={index} x={x} dy={index ? lineHeight : 0}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  )

  return (
    <section className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">{m.figure}</h2>
        <Button size="sm" onClick={download}>
          <Download aria-hidden="true" />
          {m.download}
        </Button>
      </div>
      <div
        dir="ltr"
        className="overflow-auto rounded-lg border bg-white"
        role="region"
        aria-label={m.figure}
      >
        <svg
          ref={svg}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          role="img"
          aria-label={m.figure}
          className="block h-auto w-full min-w-[37rem]"
          fontFamily="system-ui, sans-serif"
          fontSize={13}
          fill="#172334"
        >
          <title>{title}</title>
          <rect width={width} height={height} fill="#fff" />
          <text
            x={22}
            y={35}
            fontSize={22}
            fontWeight={650}
            style={{ unicodeBidi: "plaintext" }}
          >
            {title}
          </text>
          <text x={left - 12} y={65} textAnchor="end" fontWeight={600}>
            {m.depth} ({unit})
          </text>
          <text
            x={left + bandWidth / 2}
            y={65}
            textAnchor="middle"
            fontWeight={600}
          >
            {m.column}
          </text>
          <text x={layerLabelX} y={65} fontWeight={600}>
            {m.description}
          </text>
          <text x={sampleMarkerX} y={65} fontWeight={600}>
            {m.samples}
          </text>
          <path d={`M 20 75 H ${width - 20}`} stroke="#cbd5e1" />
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
                x={left - 12}
                y={y(tick)}
                textAnchor="end"
                dominantBaseline="middle"
              >
                {format.format(tick)}
              </text>
              <path d={`M ${left - 7} ${y(tick)} H ${left}`} stroke="#475569" />
            </g>
          ))}
          {layers.map((layer, index) => (
            <rect
              key={layer.top}
              x={left}
              y={y(layer.top)}
              width={bandWidth}
              height={y(layer.bottom) - y(layer.top)}
              fill={colors[index % colors.length]}
              stroke="#475569"
              strokeWidth={0.6}
            >
              <title>
                {format.format(layer.top)}–{format.format(layer.bottom)} {unit}{" "}
                · {layer.description}
              </title>
            </rect>
          ))}
          <rect
            x={left}
            y={startY}
            width={bandWidth}
            height={diagramHeight}
            fill="none"
            stroke="#475569"
          />
          {layerLabels.map((label, index) =>
            drawLabel(label, index, layerLabelX, left + bandWidth)
          )}
          <path
            d={`M ${sampleMarkerX} ${startY} V ${y(depth)}`}
            stroke="#cbd5e1"
          />
          {sampleLabels.map((label, index) => (
            <g key={index}>
              <circle cx={sampleMarkerX} cy={label.target} r={3} fill="#0e766e">
                <title>
                  {format.format(samples[index]!.depth)} {unit} ·{" "}
                  {samples[index]!.label}
                </title>
              </circle>
              {drawLabel(label, index, sampleLabelX, sampleMarkerX + 3)}
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}
