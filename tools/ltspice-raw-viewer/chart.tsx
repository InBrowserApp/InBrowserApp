import { useMemo } from "react"
import type { Samples } from "./core/raw"
import type { Mode, Range } from "./core/waveform"
import { engineering, linearTicks, logTicks, plotData } from "./plot-data"
import type { Messages } from "./types"

const units: Record<string, string> = {
  time: "s",
  frequency: "Hz",
  voltage: "V",
  current: "A",
  device_current: "A",
  subckt_current: "A",
  power: "W",
  resistance: "Ω",
}

function horizontalTicks(
  values: number[],
  position: (value: number) => number,
  format: (value: number) => string,
  left: number,
  right: number
) {
  let previousRight = left - 8
  return values.map((value) => {
    const x = position(value)
    const label = format(value)
    const halfWidth = (label.length * 8) / 2
    const anchor: "start" | "end" | "middle" =
      x - halfWidth < left ? "start" : x + halfWidth > right ? "end" : "middle"
    const labelLeft =
      anchor === "start"
        ? x
        : anchor === "end"
          ? x - 2 * halfWidth
          : x - halfWidth
    const visible = labelLeft >= previousRight + 8
    if (visible) previousRight = labelLeft + 2 * halfWidth
    return { x, anchor, label: visible ? label : undefined, value }
  })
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
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 5,
    useGrouping: false,
  })
  const logScale = log && model.xMin > 0
  const scaleX = logScale ? Math.log10 : (value: number) => value
  const xLow = scaleX(model.xMin)
  const xHigh = scaleX(model.xMax)
  const xPos = (value: number) => {
    return xLow === xHigh
      ? (left + right) / 2
      : left + (right - left) * ((scaleX(value) - xLow) / (xHigh - xLow))
  }
  const yPos = (value: number) =>
    bottom - (bottom - top) * ((value - model.yMin) / (model.yMax - model.yMin))
  const xTickCount = Math.min(8, Math.floor((right - left) / 68) + 1)
  const xValues = (logScale ? logTicks : linearTicks)(
    model.xMin,
    model.xMax,
    xTickCount
  )
  const xTicks = horizontalTicks(
    xValues,
    xPos,
    (value) => fmt.format(value / xUnits.factor),
    left,
    right
  )
  const yTicks = linearTicks(model.yMin, model.yMax, 5)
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
      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        className="stroke-border"
        fill="none"
      />
      {yTicks.map((value) => {
        const y = yPos(value)
        return (
          <g key={value}>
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
      {xTicks.map(({ x, anchor, label, value }) => (
        <g key={value}>
          <line x1={x} x2={x} y1={top} y2={bottom} className="stroke-border" />
          {label && (
            <text x={x} y={bottom + 19} direction="ltr" textAnchor={anchor}>
              {label}
            </text>
          )}
        </g>
      ))}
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
