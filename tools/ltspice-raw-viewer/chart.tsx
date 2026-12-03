import { useMemo } from "react"
import type { Samples } from "./core/raw"
import type { Mode, Range } from "./core/waveform"
import { engineering, plotData } from "./plot-data"
import type { Messages } from "./types"

const units: Record<string, string> = {
  time: "s",
  frequency: "Hz",
  voltage: "V",
  current: "A",
  power: "W",
  resistance: "Ω",
}

export function WaveformChart({
  data,
  signal,
  range,
  mode,
  log,
  width,
  m,
  lang,
}: {
  data: Samples
  signal: number
  range: Range
  mode: Mode
  log: boolean
  width: number
  m: Messages
  lang: string
}) {
  const model = useMemo(
    () => plotData(data, signal, range, mode, log),
    [data, signal, range, mode, log]
  )
  const height = Math.min(370, width + 30)
  const left = 58
  const right = width - 18
  const top = 42
  const bottom = height - 55
  const variable = data.variables[signal]!
  const xKind = data.axis?.kind ?? "sample"
  const xBase = units[xKind] ?? ""
  const yBase =
    data.complex && mode === "phase" ? "°" : (units[variable.kind] ?? "")
  const xUnits = engineering(xBase, model.xMin, model.xMax)
  const yUnits = engineering(yBase, model.yMin, model.yMax)
  const name =
    xKind === "time" || xKind === "frequency" || xKind === "sample"
      ? m[xKind]
      : data.axis!.name
  const xlabel = xUnits.label ? `${name} (${xUnits.label})` : name
  const ylabel = yUnits.label
    ? `${variable.name} (${yUnits.label})`
    : variable.name
  const fmt = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
  const fractions = width < 520 ? [0, 1 / 3, 2 / 3, 1] : [0, 0.25, 0.5, 0.75, 1]
  const xLow = log ? Math.log10(model.xMin) : model.xMin
  const xHigh = log ? Math.log10(model.xMax) : model.xMax
  const xPos = (value: number) => {
    const sample = log ? Math.log10(value) : value
    return xLow === xHigh
      ? (left + right) / 2
      : left + (right - left) * ((sample - xLow) / (xHigh - xLow))
  }
  const yPos = (value: number) =>
    bottom - (bottom - top) * ((value - model.yMin) / (model.yMax - model.yMin))
  let path = ""
  let segment = 0
  for (const point of model.points) {
    if (!point) {
      if (segment === 1) path += "h0.01"
      segment = 0
      continue
    }
    path += `${segment ? "L" : "M"}${xPos(point.x).toFixed(2)},${yPos(point.y).toFixed(2)}`
    segment++
  }
  if (segment === 1) path += "h0.01"
  const title = m.waveform.replace("{signal}", variable.name)
  return (
    <svg
      className="block h-auto w-full rounded-lg border bg-muted/15 text-foreground"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={title}
      fill="currentColor"
      fontSize="12"
    >
      <title>{title}</title>
      <text
        x={width / 2}
        y="22"
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
      >
        {ylabel}
      </text>
      {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
        const value = model.yMin + fraction * (model.yMax - model.yMin)
        const y = bottom - fraction * (bottom - top)
        return (
          <g key={fraction}>
            <line
              x1={left}
              x2={right}
              y1={y}
              y2={y}
              className="stroke-border"
            />
            <text x={left - 8} y={y + 4} textAnchor="end" direction="ltr">
              {fmt.format(value / yUnits.factor)}
            </text>
          </g>
        )
      })}
      {(xLow === xHigh ? [0.5] : fractions).map((fraction) => {
        const axis = xLow + (xHigh - xLow) * fraction
        const x = left + fraction * (right - left)
        const value = (log ? 10 ** axis : axis) / xUnits.factor
        return (
          <g key={fraction}>
            <line
              x1={x}
              x2={x}
              y1={top}
              y2={bottom}
              className="stroke-border"
            />
            <text
              x={x}
              y={bottom + 19}
              direction="ltr"
              textAnchor={
                fraction === 0 ? "start" : fraction === 1 ? "end" : "middle"
              }
            >
              {fmt.format(value)}
            </text>
          </g>
        )
      })}
      <text x={width / 2} y={height - 12} textAnchor="middle">
        {xlabel}
      </text>
      <path
        d={path}
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
