import { parseNumber } from "@workspace/localized-number"

type Triple<T> = [T, T, T]
type Reading = { voltage: number; current: number; power: number }
type Network = {
  resistance: number
  current: number
  power: number
  readings: Triple<Reading>
}

const topologies = ["series", "parallel", "mixed"] as const
type Topology = (typeof topologies)[number]
const resistanceUnits = { Ω: 1, kΩ: 1_000, MΩ: 1_000_000 } as const
type ResistanceUnit = keyof typeof resistanceUnits
type ResistanceInput = { value: string; unit: ResistanceUnit }

function parallel(resistors: number[]) {
  const smallest = Math.min(...resistors)
  return smallest / resistors.reduce((sum, value) => sum + smallest / value, 0)
}

function reading(voltage: number, current: number): Reading {
  return { voltage, current, power: voltage * current }
}

function solveNetwork(
  topology: Topology,
  voltage: number,
  resistances: Triple<number>
): Network | null {
  const [r1, r2, r3] = resistances
  const pair = topology === "mixed" ? parallel([r2, r3]) : 0
  const resistance =
    topology === "series"
      ? r1 + r2 + r3
      : topology === "parallel"
        ? parallel(resistances)
        : r1 + pair
  const current = voltage / resistance
  const power = voltage * current

  function drop(value: number) {
    const fraction = value / resistance
    // Multiply by the current when the ratio would lose precision or round to zero.
    return fraction >= 2 ** -1022 ? voltage * fraction : current * value
  }

  let readings: Triple<Reading>
  switch (topology) {
    case "series":
      readings = [
        reading(drop(r1), current),
        reading(drop(r2), current),
        reading(drop(r3), current),
      ]
      break
    case "parallel":
      readings = [
        reading(voltage, voltage / r1),
        reading(voltage, voltage / r2),
        reading(voltage, voltage / r3),
      ]
      break
    case "mixed": {
      const branchVoltage = drop(pair)
      readings = [
        reading(drop(r1), current),
        reading(branchVoltage, branchVoltage / r2 || current * (pair / r2)),
        reading(branchVoltage, branchVoltage / r3 || current * (pair / r3)),
      ]
      break
    }
  }
  const values = [
    resistance,
    current,
    power,
    ...readings.flatMap(({ voltage, current, power }) => [
      voltage,
      current,
      power,
    ]),
  ]
  return values.every(Number.isFinite)
    ? { resistance, current, power, readings }
    : null
}

function readInputs(
  topology: Topology,
  voltage: string,
  inputs: Triple<ResistanceInput>,
  locale: string
) {
  const supply = parseNumber(voltage, locale)
  if (supply.kind !== "valid") return { kind: "invalid" } as const

  const numbers = inputs.map(({ value }) => {
    const parsed = parseNumber(value, locale)
    return parsed.kind === "valid" ? parsed.value : NaN
  })
  if (numbers.some((value) => !Number.isFinite(value) || value <= 0))
    return { kind: "invalid" } as const

  const resistances = inputs.map(
    ({ unit }, index) => numbers[index]! * resistanceUnits[unit]
  ) as Triple<number>
  if (!resistances.every(Number.isFinite)) return { kind: "range" } as const
  const network = solveNetwork(topology, supply.value, resistances)
  return network
    ? ({ kind: "valid", network } as const)
    : ({ kind: "range" } as const)
}

export { readInputs, resistanceUnits, topologies }
export type { Network, ResistanceInput, ResistanceUnit, Topology, Triple }
