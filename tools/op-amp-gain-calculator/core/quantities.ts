import { parseNumber } from "@workspace/localized-number"

const resistanceUnits = { Ω: 1, kΩ: 1e3, MΩ: 1e6 } as const

type ResistanceUnit = keyof typeof resistanceUnits

type ResistanceInput = { raw: string; unit: ResistanceUnit }

function readNumber(raw: string, locale: string) {
  const parsed = parseNumber(raw, locale)
  return parsed.kind === "valid" ? parsed.value : NaN
}

function readResistance({ raw, unit }: ResistanceInput, locale: string) {
  return readNumber(raw, locale) * resistanceUnits[unit]
}

function formatNumber(value: number, locale: string) {
  const amount = Math.abs(value)
  return new Intl.NumberFormat(locale, {
    maximumSignificantDigits: 6,
    notation:
      amount >= 1e9 || (amount < 1e-4 && amount > 0)
        ? "scientific"
        : "standard",
  }).format(value === 0 ? 0 : value)
}

function formatResistance(value: number, locale: string) {
  const unit = value >= 1e6 ? "MΩ" : value >= 1e3 ? "kΩ" : "Ω"
  return `${formatNumber(value / resistanceUnits[unit], locale)} ${unit}`
}

export {
  formatNumber,
  formatResistance,
  readNumber,
  readResistance,
  resistanceUnits,
}
export type { ResistanceInput, ResistanceUnit }
