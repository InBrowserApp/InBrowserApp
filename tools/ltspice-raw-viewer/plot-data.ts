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

const tickMultipliers = [
  [1.5, 1],
  [2.25, 2],
  [3.75, 2.5],
  [7.5, 5],
] as const

export function engineering(unit: string, a: number, b: number) {
  const peak = Math.max(Math.abs(a), Math.abs(b))
  const pair =
    unit && unit !== "°" && prefixes.find(([factor]) => peak >= factor)
  return pair
    ? { factor: pair[0], label: pair[1] + unit }
    : { factor: 1, label: unit }
}

export function linearTicks(min: number, max: number, count: number) {
  if (min === max) return [min]
  const ideal = (max - min) / (count - 1)
  const power = 10 ** Math.floor(Math.log10(ideal))
  if (!Number.isFinite(power) || power === 0) return [min, max]
  const step =
    power *
    (tickMultipliers.find(([limit]) => ideal / power < limit)?.[1] ?? 10)
  const first = Math.ceil(min / step - 1e-10)
  const last = Math.floor(max / step + 1e-10)
  const ticks = new Set<number>()
  for (let i = 0; i <= last - first; i++) {
    // Clamp rounding at the two bounds without changing the plotted domain.
    ticks.add(Math.min(max, Math.max(min, (first + i) * step)))
  }
  return ticks.size > 1 ? [...ticks] : [min, max]
}

export function logTicks(min: number, max: number, count: number) {
  if (min === max) return [min]
  const decades = Array.from(
    { length: Math.floor(Math.log10(max)) - Math.floor(Math.log10(min)) + 1 },
    (_, i) => 10 ** (Math.floor(Math.log10(min)) + i)
  )
  const inRange = (tick: number) => tick >= min && tick <= max
  const major = decades.filter(inRange)
  if (major.length >= 3) {
    const stride = Math.ceil(major.length / count)
    return major.filter((_, index) => index % stride === 0)
  }
  const minor = decades
    .flatMap((decade) => [decade, 2 * decade, 5 * decade])
    .filter(inRange)
  return minor.length >= 2 ? minor : linearTicks(min, max, count)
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
    const validX = Number.isFinite(x) && (!log || x > 0)
    if (validX) {
      xMin = Math.min(x, xMin)
      xMax = Math.max(x, xMax)
    }
    if (validX && Number.isFinite(y)) {
      yMin = Math.min(y, yMin)
      yMax = Math.max(y, yMax)
      if (!min || y < min.y) min = { i, x, y }
      if (!max || y > max.y) max = { i, x, y }
    } else {
      flush()
      if (points.at(-1)) points.push(null)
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
