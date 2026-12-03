import type { Samples } from "./core/raw"
import { sample, type Mode, type Range } from "./core/waveform"

type Datum = { i: number; x: number; y: number }
const prefixes = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
] as const

export function engineering(unit: string, a: number, b: number) {
  const peak = Math.max(Math.abs(a), Math.abs(b))
  const pair =
    unit && unit !== "°" && prefixes.find(([factor]) => peak >= factor)
  return pair
    ? { factor: pair[0], label: pair[1] + unit }
    : { factor: 1, label: unit }
}

export function plotData(
  data: Samples,
  signal: number,
  range: Range,
  mode: Mode,
  log: boolean
) {
  const width = Math.ceil((range.end - range.start) / 800)
  const points: Array<Datum | null> = []
  let xMin = Infinity
  let xMax = -Infinity
  let yMin = Infinity
  let yMax = -Infinity
  let min: Datum | undefined
  let max: Datum | undefined

  function flush() {
    if (!min || !max) return
    if (min.i === max.i) points.push(min)
    else if (min.i < max.i) points.push(min, max)
    else points.push(max, min)
    min = undefined
    max = undefined
  }

  for (let i = range.start; i < range.end; i++) {
    const x = data.x(i)
    const y = sample(data, i, signal, mode)
    if (Number.isFinite(x) && (!log || x > 0)) {
      xMin = Math.min(x, xMin)
      xMax = Math.max(x, xMax)
      if (Number.isFinite(y)) {
        yMin = Math.min(y, yMin)
        yMax = Math.max(y, yMax)
        if (!min || y < min.y) min = { i, x, y }
        if (!max || y > max.y) max = { i, x, y }
      } else {
        flush()
        if (points.at(-1)) points.push(null)
      }
    }
    if ((i + 1 - range.start) % width === 0) flush()
  }
  flush()
  if (!Number.isFinite(xMin)) [xMin, xMax] = [0, 1]
  if (!Number.isFinite(yMin)) [yMin, yMax] = [0, 1]
  const padding =
    yMin === yMax ? Math.abs(yMin) * 0.05 || 1 : (yMax - yMin) * 0.06
  return { points, xMin, xMax, yMin: yMin - padding, yMax: yMax + padding }
}
