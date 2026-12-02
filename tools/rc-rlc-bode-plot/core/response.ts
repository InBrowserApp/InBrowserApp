const filters = ["rcLow", "rcHigh", "rlcLow", "rlcBand", "rlcHigh"] as const

type Filter = (typeof filters)[number]
type Circuit =
  | { type: "rcLow" | "rcHigh"; corner: number }
  | {
      type: "rlcLow" | "rlcBand" | "rlcHigh"
      corner: number
      q: number
      bandwidth: number
    }

const outputComponent = {
  rcLow: "C",
  rcHigh: "R",
  rlcLow: "C",
  rlcBand: "R",
  rlcHigh: "L",
} as const
const radiansToDegrees = 180 / Math.PI
const cyclesPerRadian = 1 / (2 * Math.PI)

function isRlc(filter: Filter) {
  return filter !== "rcLow" && filter !== "rcHigh"
}

function createCircuit(
  type: Filter,
  resistance: number,
  capacitance: number,
  inductance: number
): Circuit | null {
  if (!isRlc(type)) {
    const corner =
      cyclesPerRadian /
      Math.max(resistance, capacitance) /
      Math.min(resistance, capacitance)
    return usableCorner(corner) ? { type, corner } : null
  }

  const rootL = Math.sqrt(inductance)
  const rootC = Math.sqrt(capacitance)
  const corner = cyclesPerRadian / rootL / rootC
  const q = rootL / rootC / resistance
  const bandwidth = (resistance / inductance) * cyclesPerRadian
  if (
    !usableCorner(corner) ||
    q <= 0 ||
    !Number.isFinite(q) ||
    !Number.isFinite(1 / q) ||
    bandwidth <= 0 ||
    !Number.isFinite(bandwidth)
  ) {
    return null
  }
  return { type, corner, q, bandwidth }
}

function usableCorner(frequency: number) {
  return frequency / 100 > 0 && Number.isFinite(frequency * 100)
}

function responseAt(
  circuit: Circuit,
  ratio: number,
  logRatio = Math.log10(ratio)
) {
  if (!Number.isFinite(logRatio)) return null

  const belowCorner = ratio <= 1
  const scale = belowCorner ? ratio : 1 / ratio
  const logScale = Math.max(0, logRatio)

  if (!("q" in circuit)) {
    const lowPass = circuit.type === "rcLow"
    const denominator = Math.log10(Math.hypot(1, scale)) + logScale
    return {
      magnitude: 20 * ((lowPass ? 0 : logRatio) - denominator),
      phase:
        (lowPass ? -Math.atan(ratio) : Math.atan2(1, ratio)) * radiansToDegrees,
    }
  }

  // Divide by (f/f₀)² above resonance so the denominator stays finite.
  const real = (belowCorner ? 1 : -1) * (1 - scale) * (1 + scale)
  const damping = 1 / circuit.q
  const imaginary = scale * damping
  const angle = Math.atan2(imaginary, real) * radiansToDegrees
  const denominator = Math.log10(Math.hypot(real, imaginary)) + 2 * logScale
  switch (circuit.type) {
    case "rlcLow":
      return { magnitude: -20 * denominator, phase: -angle }
    case "rlcBand":
      return {
        magnitude: 20 * (logRatio + Math.log10(damping) - denominator),
        phase: 90 - angle,
      }
    case "rlcHigh":
      return {
        magnitude: 20 * (2 * logRatio - denominator),
        phase: 180 - angle,
      }
  }
}

export { createCircuit, filters, isRlc, outputComponent, responseAt }
export type { Circuit, Filter }
