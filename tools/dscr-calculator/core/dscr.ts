/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type Period = "monthly" | "annual"
export type Field = "income" | "debt" | "target"
export type InputValues = Record<Field, string>

export function example(lang: string): InputValues {
  return { income: "72000", debt: "4500", target: (1.25).toLocaleString(lang) }
}

type ErrorKey = "invalid" | "positive" | "targetError"
const D = Decimal.clone({ precision: 40 })

export function calculate(values: InputValues, period: Period, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const raw = values[key].trim()
    if (!raw) return
    const parsed =
      raw.length > 32 || /e/i.test(raw)
        ? null
        : parseDecimalText(raw.replaceAll("−", "-"), lang, {
            allowGrouping: false,
          })
    if (
      parsed?.kind !== "valid" ||
      !/^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      errors[key] = key === "target" ? "targetError" : "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "target") {
      if (n.lte(0) || n.gte(1000)) errors[key] = "targetError"
    } else if (n.abs().gte(1e12)) errors[key] = "invalid"
    else if (key === "debt" && n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n
  }
  const income = read("income"),
    debt = read("debt"),
    target = read("target")
  if (!income || !debt || !target) return { errors }
  const service = debt.times(period === "monthly" ? 12 : 1)
  const required = service.times(target)
  const limit = income
    .div(target.times(12))
    .toDecimalPlaces(2, Decimal.ROUND_FLOOR)
  const fmt = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const amount = (value: Decimal) => fmt.format(value.toFixed(2) as `${number}`)
  const ratio = income.div(service)
  const shown = ratio.toDecimalPlaces(2)
  // Avoid displaying a rounded equality at break-even or the chosen threshold.
  const boundary = shown.eq(1) || shown.eq(target) || shown.isZero()
  const sign =
    boundary && !shown.eq(ratio) ? (ratio.lt(shown) ? "< " : "> ") : ""
  return {
    errors,
    result: {
      ratio: sign + amount(shown) + "×",
      met: income.gte(required),
      target: amount(target) + "×",
      income: amount(income),
      service: amount(service),
      cash: amount(income.minus(service)),
      minimum: amount(required.toDecimalPlaces(2, Decimal.ROUND_CEIL)),
      maximum: limit.gt(0) ? amount(limit) : null,
    },
  }
}
