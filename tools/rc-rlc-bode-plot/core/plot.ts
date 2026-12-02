import { responseAt } from "./response"
import type { Circuit } from "./response"

const sweepDecades = 2
const decades = Array.from(
  { length: 2 * sweepDecades + 1 },
  (_, i) => i - sweepDecades
)
const phaseLimits = {
  rcLow: [-90, 0],
  rcHigh: [0, 90],
  rlcLow: [-180, 0],
  rlcBand: [-90, 90],
  rlcHigh: [0, 180],
} as const
const baseSamples = Array.from({ length: 241 }, (_, index) =>
  probeRatio(index / 240)
)

function ratioPosition(ratio: number) {
  return (Math.log10(ratio) + sweepDecades) / (2 * sweepDecades)
}

function probeRatio(position: number) {
  return 10 ** ((2 * position - 1) * sweepDecades)
}

function responsePlot(circuit: Circuit) {
  const samples = [...baseSamples]
  if ("q" in circuit) {
    // Include samples around the half-power points even when the passband is very narrow.
    for (const width of [0.125, 0.25, 0.5, 1, 2, 4, 8]) {
      const half = width / circuit.q / 2
      const upper = Math.hypot(1, half) + half
      if (upper <= 100) samples.push(1 / upper, upper)
    }
    if (circuit.q > Math.SQRT1_2) {
      const peak = Math.sqrt(1 - 0.5 / circuit.q / circuit.q)
      if (peak >= 0.01) samples.push(peak, 1 / peak)
    }
  }
  const points = samples
    .sort((a, b) => a - b)
    .map((ratio) => ({
      x: ratioPosition(ratio),
      ...responseAt(circuit, ratio)!,
    }))
  const low = Math.min(-1, ...points.map(({ magnitude }) => magnitude))
  const high = Math.max(0, ...points.map(({ magnitude }) => magnitude))
  const padding = (high - low) * 0.05
  const magnitudeBounds = [low - padding, high + padding] as const
  const targetStep = (high - low) / 5
  const scale = 10 ** Math.floor(Math.log10(targetStep))
  const step =
    [1, 2, 5, 10].find((factor) => factor * scale >= targetStep)! * scale
  const first = Math.ceil(magnitudeBounds[0] / step)
  const last = Math.floor(magnitudeBounds[1] / step)
  const magnitudeTicks = Array.from(
    { length: last - first + 1 },
    (_, index) => step * (first + index)
  )
  const [start, end] = phaseLimits[circuit.type]
  const phaseTicks = Array.from(
    { length: 5 },
    (_, index) => start + (index * (end - start)) / 4
  )
  return {
    points,
    magnitudeTicks,
    phaseTicks,
    magnitudeBounds,
    phaseBounds: phaseLimits[circuit.type],
  }
}

export { decades, probeRatio, ratioPosition, responsePlot }
