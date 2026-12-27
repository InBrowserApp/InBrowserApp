import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const bases = ["waterOnly", "combined", "dry"] as const
export type Basis = (typeof bases)[number]
export const weights = { g: 1, kg: 1000, oz: 28.349523125, lb: 453.59237 }
export const waterUnits = {
  mL: 1,
  L: 1000,
  "US fl oz": 29.5735295625,
  "US cup": 236.5882365,
  "US qt": 946.352946,
  "US gal": 3785.411784,
  ...weights,
}
export const example = { water: "400", vegetables: "600", percent: "2" }

export function calculate(
  values: typeof example,
  basis: Basis,
  waterUnit: keyof typeof waterUnits,
  vegetableUnit: keyof typeof weights,
  lang: string
) {
  const errors: Partial<Record<keyof typeof example, "positive" | "range">> = {}
  function parse(key: keyof typeof example) {
    const text = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    if (text.length <= 64) {
      const raw =
        key === "percent"
          ? text
              .replace(/[\u061c\u200e\u200f]/g, "")
              .replace(/^[%٪％]|[%٪％]$/, "")
          : text
      const parsed = parseDecimalText(
        lang === "ar" ? raw.replace(".", "٫") : raw,
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "valid") {
        const n = new Decimal(parsed.value)
        if (n.gt(0) && (key !== "percent" || n.lte(100))) return n
      }
    }
    errors[key] = key === "percent" ? "range" : "positive"
    return undefined
  }
  const water =
    basis === "dry"
      ? new Decimal(0)
      : parse("water")?.times(waterUnits[waterUnit])
  const vegetables =
    basis === "waterOnly"
      ? new Decimal(0)
      : parse("vegetables")?.times(weights[vegetableUnit])
  const percent = parse("percent")
  if (!water || !vegetables || !percent) return { errors }
  const base = water.plus(vegetables)
  const salt = base.times(percent).div(100)
  return {
    errors,
    result: { base, percent, salt, ounces: salt.div(weights.oz) },
  }
}
