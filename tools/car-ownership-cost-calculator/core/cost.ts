/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const example = {
  price: "30000",
  resale: "15000",
  years: "5",
  distance: "15000",
  interest: "1000",
  energy: "1500",
  insurance: "1200",
  repairs: "600",
  taxes: "300",
  other: "400",
}
export const blank = {
  price: "",
  resale: "",
  years: "",
  distance: "",
  interest: "",
  energy: "",
  insurance: "",
  repairs: "",
  taxes: "",
  other: "",
}
export type Field = keyof typeof example
export const required = ["price", "resale", "years", "distance"] as const
export const annual = [
  "energy",
  "insurance",
  "repairs",
  "taxes",
  "other",
] as const

const D = Decimal.clone({ precision: 80 })
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "amountError" | "yearsError" | "distanceError">
  > = {}
  const values = { ...blank }
  for (const key of [...required, "interest", ...annual] as const) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed = raw.length <= 18 ? parseDecimalText(raw, lang) : null
    const text = parsed?.kind === "valid" ? parsed.value : ""
    if (key === "years") {
      if (!/^[0-9]+$/.test(text) || Number(text) === 0)
        errors[key] = "yearsError"
    } else if (!/^\d+(?:\.\d{0,2})?$/.test(text))
      errors[key] = key === "distance" ? "distanceError" : "amountError"
    values[key] = text
  }
  if (Object.keys(errors).length || required.some((key) => !values[key]))
    return { errors }
  const years = new D(values.years)
  const distance = new D(values.distance)
  const costs = [
    ["depreciation", new D(values.price).minus(values.resale)],
    ["interest", new D(values.interest || 0)],
    ...annual.map((key) => [key, years.times(values[key] || 0)] as const),
  ] as const
  const total = costs.reduce((sum, [, amount]) => sum.plus(amount), new D(0))
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: Decimal) =>
    money.format(n.toDecimalPlaces(2).toFixed(2) as `${number}`)
  const per = distance.isZero() ? undefined : total.div(distance.times(years))
  return {
    errors,
    result: {
      total: format(total),
      year: format(total.div(years)),
      month: format(total.div(years.times(12))),
      per:
        per === undefined
          ? undefined
          : new Intl.NumberFormat(
              lang,
              !per.isZero() && per.abs().lt("0.001")
                ? { maximumSignificantDigits: 3 }
                : { minimumFractionDigits: 2, maximumFractionDigits: 4 }
            ).format(per.toFixed() as `${number}`),
      costs: costs.map(([key, amount]) => [key, format(amount)] as const),
    },
  }
}
