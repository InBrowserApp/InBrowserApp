import type { Log } from "./log"
import type { Messages } from "./messages"

export const reportWidth = 760
export const lineHeight = 17
export const fontSize = 13
export const colors = ["#d5bc97", "#b2c8b5", "#d9c886", "#aabed2", "#c8b2a1"]

function wrap(text: string, limit: number, measure: (text: string) => number) {
  const words = text.match(/\S+/gu) ?? []
  const lines: string[] = []
  let line = ""
  const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (measure(candidate) <= limit) {
      line = candidate
      continue
    }
    if (line) lines.push(line)
    line = ""
    for (const { segment } of graphemes.segment(word)) {
      if (line && measure(line + segment) > limit) {
        lines.push(line)
        line = ""
      }
      line += segment
    }
  }
  if (line) lines.push(line)
  return lines
}

type Caption = { target: number; lines: string[] }

function positionLabels(labels: Caption[], startY: number) {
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

export function depthTicks(total: number) {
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

export type FigureProps = {
  log: Log
  hole: string
  unit: "m" | "ft"
  lang: string
  messages: Messages
}

export function layoutFigure(
  { log, hole, unit, lang, messages: m }: FigureProps,
  width: number
) {
  const { layers, samples, depth } = log
  const compact = width < 545
  const margin = compact ? 10 : 22
  const left = compact ? 63 : 92
  const bandWidth = compact ? 31 : 68
  const layerLabelX = left + bandWidth + (compact ? 12 : 25)
  const sampleMarkerX = Math.round(width * 0.7)
  const sampleLabelX = sampleMarkerX + (compact ? 12 : 27)
  const diagramHeight = Math.max(356, 44 * layers.length, 41 * samples.length)
  const context = document.createElement("canvas").getContext("2d")
  const lines = (
    value: string,
    limit: number,
    size = fontSize,
    weight = 400
  ) => {
    if (context) context.font = `${weight} ${size}px system-ui`
    return wrap(
      value,
      limit,
      (text) => context?.measureText(text).width ?? text.length * size
    )
  }
  const tickFormat = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: compact ? 4 : 6,
    notation:
      depth >= (compact ? 10_000 : 100_000) || depth < 0.001
        ? "engineering"
        : "standard",
  })
  const valueFormat = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 15,
  })
  const value = (reading: number) => valueFormat.format(reading)
  const title = hole.trim() || m.figure
  const titleLines = lines(title, width - 2 * margin, 22, 650)
  const headerY = 59 + (titleLines.length - 1) * 26
  const headings: {
    text: string
    limit: number
    x: number
    anchor?: "end" | "middle"
  }[] = [
    {
      text: `${m.depth} (${unit})`,
      limit: left - margin - 9,
      x: left - 9,
      anchor: "end",
    },
    {
      text: m.description,
      limit: sampleMarkerX - layerLabelX - 11,
      x: layerLabelX,
    },
    {
      text: m.samples,
      limit: width - sampleMarkerX - margin,
      x: sampleMarkerX,
    },
  ]
  if (!compact)
    headings.push({
      text: m.column,
      limit: bandWidth,
      x: left + bandWidth / 2,
      anchor: "middle",
    })
  const headers = headings.map(({ text, limit, ...heading }) => ({
    ...heading,
    lines: lines(text, limit, fontSize, 600),
  }))
  const headerBottom =
    headerY +
    (Math.max(...headers.map((item) => item.lines.length)) - 1) * lineHeight
  const startY = headerBottom + 28
  const y = (reading: number) => startY + (reading / depth) * diagramHeight
  const layerLabels = positionLabels(
    layers.map((layer) => ({
      target: y(layer.top + (layer.bottom - layer.top) / 2),
      lines: lines(
        `${value(layer.top)}–${value(layer.bottom)} ${unit} · ${layer.description}`,
        sampleMarkerX - layerLabelX - 11
      ),
    })),
    startY
  )
  const sampleLabels = positionLabels(
    samples.map((sample) => ({
      target: y(sample.depth),
      lines: lines(
        `${value(sample.depth)} ${unit} · ${sample.label}`,
        width - sampleLabelX - margin
      ),
    })),
    startY
  )
  const height = Math.ceil(
    Math.max(
      y(depth),
      layerLabels.at(-1)?.bottom ?? 0,
      sampleLabels.at(-1)?.bottom ?? 0
    ) + 29
  )

  return {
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
  }
}
