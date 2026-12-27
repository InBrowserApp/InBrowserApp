import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const example = {
  shift: "8",
  breaks: "30",
  demand: "600",
  cycle: "50",
  shiftUnit: "h",
  cycleUnit: "s",
}
export type Field = "shift" | "breaks" | "demand" | "cycle"
// Keep products and whole-unit comparisons exact for plain decimals up to 24 characters.
const D = Decimal.clone({ precision: 100 })

export function format(value: Decimal, lang: string) {
  if (value.isInteger())
    return BigInt(value.toFixed()).toLocaleString(lang, { useGrouping: false })
  return value
    .toNumber()
    .toLocaleString(lang, { useGrouping: false, maximumSignificantDigits: 8 })
}

// Rounding a maximum cycle time up can leave the shift one unit short.
export function target(value: Decimal, lang: string) {
  return format(value.toSignificantDigits(8, Decimal.ROUND_DOWN), lang)
}

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, "positive" | "whole" | "breakError">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      raw.length <= 24 &&
      parsed.kind === "valid" &&
      !/e/i.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (
        key === "breaks"
          ? n.gte(0)
          : n.gt(0) && (key !== "demand" || n.isInteger())
      )
        return n
    }
    errors[key] =
      key === "breaks" ? "breakError" : key === "demand" ? "whole" : "positive"
    return undefined
  }
  const shift = read("shift")?.times(input.shiftUnit === "h" ? 60 : 1)
  const breaks = read("breaks") ?? new D(0)
  const demand = read("demand")
  const cycle = read("cycle")?.times(input.cycleUnit === "min" ? 60 : 1)
  if (shift && breaks.gte(shift)) errors.breaks = "breakError"
  if (!shift || !demand || errors.breaks) return { errors }
  const available = shift.minus(breaks)
  const seconds = available.times(60)
  const compare = (secondsPerUnit: Decimal) => {
    const capacity = seconds.divToInt(secondsPerUnit)
    return {
      capacity,
      gap: capacity.minus(demand),
      remaining: seconds.minus(secondsPerUnit.times(demand)).div(60),
    }
  }
  return {
    errors,
    result: {
      available,
      demand,
      takt: seconds.div(demand),
      rate: demand.times(60).div(available),
      comparison: cycle && compare(cycle),
    },
  }
}
