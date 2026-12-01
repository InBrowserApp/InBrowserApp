import { parseNumber } from "@workspace/localized-number"

export const concentrationUnits = {
  "mol/L": { scale: 1, molar: true },
  "mmol/L": { scale: 1e-3, molar: true },
  "µmol/L": { scale: 1e-6, molar: true },
  "g/L": { scale: 1, molar: false },
  "mg/L": { scale: 1e-3, molar: false },
  "mg/mL": { scale: 1, molar: false },
} as const

export const volumeUnits = { L: 1, mL: 1e-3, µL: 1e-6 } as const

export type Mode = "prepare" | "dilute"
export type Values = {
  target: string
  stock: string
  volume: string
  molarMass: string
  concentrationUnit: keyof typeof concentrationUnits
  volumeUnit: keyof typeof volumeUnits
}

export function calculateSolution(mode: Mode, values: Values, lang: string) {
  const concentration = concentrationUnits[values.concentrationUnit]
  const extra =
    mode === "dilute"
      ? values.stock
      : concentration.molar
        ? values.molarMass
        : "1"
  const target = parseNumber(values.target, lang)
  const volume = parseNumber(values.volume, lang)
  const factor = parseNumber(extra, lang)
  if (
    target.kind === "empty" ||
    volume.kind === "empty" ||
    factor.kind === "empty"
  ) {
    return { status: "empty" } as const
  }
  if (
    target.kind !== "valid" ||
    volume.kind !== "valid" ||
    factor.kind !== "valid" ||
    target.value < 0 ||
    volume.value <= 0 ||
    factor.value <= 0
  ) {
    return { status: "invalid" } as const
  }

  if (mode === "dilute" && target.value > factor.value) {
    return { status: "tooConcentrated" } as const
  }

  // Dilution uses the same concentration units on both sides. Preparation uses L and g.
  const liters = volume.value * volumeUnits[values.volumeUnit]
  const targetPerLiter = target.value * concentration.scale
  const value =
    mode === "dilute"
      ? (target.value / factor.value) * volume.value
      : targetPerLiter * liters * factor.value
  if (!Number.isFinite(value) || (value === 0 && target.value !== 0)) {
    return { status: "invalid" } as const
  }

  return { status: "ready", value, finalVolume: volume.value } as const
}
