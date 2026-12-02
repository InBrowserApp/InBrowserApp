import type { Signal } from "./waveform"

const step = 44
const laneHeight = 43
const top = 45
const amplitude = 10

function buildDiagram(signals: Signal[]) {
  const slots = signals.reduce(
    (largest, { states }) => Math.max(largest, states.length),
    0
  )
  const start = signals.reduce(
    (largest, { name }) => Math.max(largest, Array.from(name).length * 13 + 30),
    104
  )
  const width = start + slots * step + 22
  const height = top + signals.length * laneHeight + 12
  const tickStride = Math.max(1, Math.ceil(slots / 32))
  const ticks = Array.from(
    { length: Math.floor(slots / tickStride) + 1 },
    (_, index) => index * tickStride
  )
  if (ticks.at(-1) !== slots) ticks.push(slots)

  const lanes = signals.map(({ name, states }, index) => {
    const y = top + index * laneHeight + laneHeight / 2
    const known: string[] = []
    const unknown: string[] = []
    const impedance: string[] = []
    let previousY: number | undefined

    for (let first = 0; first < states.length;) {
      const state = states[first]!
      let end = first + 1
      while (states[end] === state) end++
      const left = start + first * step
      const right = start + end * step

      if (state === "x") {
        unknown.push(
          `M${left} ${y - amplitude}H${right}V${y + amplitude}H${left}Z`
        )
        previousY = undefined
      } else if (state === "z") {
        impedance.push(`M${left} ${y}H${right}`)
        previousY = undefined
      } else {
        const level = state === "1" ? y - amplitude : y + amplitude
        if (previousY === undefined) known.push(`M${left} ${level}H${right}`)
        else known.push(`V${level}H${right}`)
        previousY = level
      }

      first = end
    }

    return {
      name,
      y,
      known: known.join(""),
      unknown: unknown.join(""),
      impedance: impedance.join(""),
    }
  })

  return {
    width,
    height,
    ticks: ticks.map((index) => ({ index, x: start + index * step })),
    lanes,
  }
}

export { buildDiagram }
