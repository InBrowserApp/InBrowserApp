const topologies = ["nonInverting", "inverting", "follower"] as const
const modes = ["gain", "feedback"] as const

type Topology = (typeof topologies)[number]
type Mode = (typeof modes)[number]

function feedbackFor(
  topology: Topology,
  mode: Mode,
  resistance: number,
  value: number
) {
  if (topology === "follower") return { gain: 1, feedback: null } as const
  if (!(resistance > 0)) return "invalidResistors"
  if (!Number.isFinite(resistance)) return "calculationRange"
  const inverting = topology === "inverting"
  const baseline = inverting ? 0 : 1
  const sign = inverting ? -1 : 1
  if (mode === "gain") {
    if (!(value >= 0)) return "invalidResistors"
    const gain = baseline + sign * (value / resistance)
    return Number.isFinite(gain)
      ? { gain, feedback: value }
      : "calculationRange"
  }
  const ratio = sign * (value - baseline)
  if (!(ratio >= 0))
    return inverting ? "invalidInvertingGain" : "invalidNonInvertingGain"
  const feedback = ratio * resistance
  return Number.isFinite(feedback) && (ratio === 0 || feedback > 0)
    ? { gain: value, feedback }
    : "calculationRange"
}

function calculateOutput(gain: number, input: number, reference: number) {
  if (![input, reference].every(Number.isFinite)) return "invalidVoltages"
  if (gain === 1) return input
  if (gain === 0) return reference
  const ideal = reference + gain * (input - reference)
  if (Number.isFinite(ideal)) return ideal
  // The final result may still be finite when the intermediate offset overflows.
  const scaled = (reference / 2 + gain * (input / 2 - reference / 2)) * 2
  return Number.isFinite(scaled) ? scaled : "calculationRange"
}

function applyLimits(ideal: number, low: number, high: number) {
  if (![low, high].every(Number.isFinite)) return "invalidVoltages"
  if (low >= high) return "invalidLimits"
  if (ideal < low) return { limit: "clipsLow", output: low } as const
  if (ideal > high) return { limit: "clipsHigh", output: high } as const
  return { limit: "withinLimits", output: ideal } as const
}

export { applyLimits, calculateOutput, feedbackFor, modes, topologies }
export type { Mode, Topology }
