import { parseNumber } from "@workspace/localized-number"

const units = {
  Ω: 1,
  kΩ: 1e3,
  MΩ: 1e6,
  pF: 1e-12,
  nF: 1e-9,
  µF: 1e-6,
  mF: 1e-3,
  F: 1,
  µH: 1e-6,
  mH: 1e-3,
  H: 1,
  Hz: 1,
  kHz: 1e3,
  MHz: 1e6,
  GHz: 1e9,
} as const

type Quantity = { raw: string; unit: keyof typeof units }

const componentFields = [
  { key: "resistance", symbol: "R", units: ["Ω", "kΩ", "MΩ"] },
  { key: "capacitance", symbol: "C", units: ["pF", "nF", "µF", "mF", "F"] },
  { key: "inductance", symbol: "L", units: ["µH", "mH", "H"] },
] as const

const frequencyUnits = ["Hz", "kHz", "MHz", "GHz"] as const
const largestFirst = [...frequencyUnits].reverse()

function readQuantity(quantity: Quantity, locale: string) {
  const parsed = parseNumber(quantity.raw, locale)
  return parsed.kind === "valid" && parsed.value > 0
    ? parsed.value * units[quantity.unit]
    : NaN
}

function frequencyQuantity(
  frequency: number,
  locale: string,
  precision = 5
): Quantity {
  const unit = largestFirst.find((name) => frequency >= units[name]) ?? "Hz"
  const amount = frequency / units[unit]
  const raw =
    amount < 1e-3 || amount >= 1e6
      ? Number(amount.toPrecision(precision)).toExponential()
      : new Intl.NumberFormat(locale, {
          maximumSignificantDigits: precision,
          useGrouping: false,
        }).format(amount)
  return { raw, unit }
}

function formatFrequency(frequency: number, locale: string, precision = 5) {
  const { raw, unit } = frequencyQuantity(frequency, locale, precision)
  return `${raw} ${unit}`
}

export {
  componentFields,
  formatFrequency,
  frequencyQuantity,
  frequencyUnits,
  readQuantity,
}
export type { Quantity }
