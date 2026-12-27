/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 100 })
export const fields = {
  direct: ["dio", "dso", "dpo"],
  financial: [
    "period",
    "cost",
    "inventory",
    "sales",
    "receivables",
    "purchases",
    "payables",
  ],
} as const
export type Mode = keyof typeof fields
type Field = (typeof fields)[Mode][number]
export type Values = Record<Field, string>
export const example: Values = {
  dio: "30",
  dso: "15",
  dpo: "15",
  period: "90",
  cost: "60000",
  sales: "90000",
  inventory: "20000",
  receivables: "15000",
  payables: "10000",
  purchases: "",
}
type Issue = "periodError" | "positiveError" | "error"
export function calculate(input: Values, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  function parse(raw: string, key: Field) {
    if (
      raw.length > 48 ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    )
      return null
    const text = raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    // A leading zero followed by a separator may be a pasted decimal fraction.
    const allowGrouping =
      mode === "financial" && key !== "period" && !/^[+-]?[0٠०๐]/u.test(text)
    return parseDecimalText(text, lang, { allowGrouping })
  }
  let missing = false
  for (const key of fields[mode]) {
    const raw = input[key].trim()
    if (!raw) {
      if (key !== "purchases") missing = true
      continue
    }
    const parsed = parse(raw, key)
    const positive = key === "cost" || key === "sales" || key === "purchases"
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (
        key === "period"
          ? n.isInteger() && n.gt(0)
          : positive
            ? n.gt(0)
            : n.gte(0)
      ) {
        values[key] = n.abs()
        continue
      }
    }
    errors[key] =
      key === "period" ? "periodError" : positive ? "positiveError" : "error"
  }
  if (missing || Object.keys(errors).length) return { errors }
  let dio = values.dio!,
    dso = values.dso!,
    dpo = values.dpo!
  let denominator = new D(1)
  const estimated = mode === "financial" && !values.purchases
  if (mode === "financial") {
    const cost = values.cost!,
      sales = values.sales!,
      purchases = values.purchases ?? cost,
      days = values.period!
    // Keep one common denominator until after subtraction, including exact zero cycles.
    denominator = cost.times(sales).times(purchases)
    dio = values.inventory!.times(days).times(sales).times(purchases)
    dso = values.receivables!.times(days).times(cost).times(purchases)
    dpo = values.payables!.times(days).times(cost).times(sales)
  }
  const operating = dio.plus(dso)
  const cycle = operating.minus(dpo)
  const direction: "zero" | "positive" | "negative" = cycle.isZero()
    ? "zero"
    : cycle.gt(0)
      ? "positive"
      : "negative"
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function days(n: Decimal) {
    const value = n.div(denominator)
    return (value.abs().lt(0.01) ? small : format).format(
      value.toFixed() as `${number}`
    )
  }
  return {
    errors,
    result: {
      cycle: days(cycle),
      operating: days(operating),
      dio: days(dio),
      dso: days(dso),
      dpo: days(dpo),
      estimated,
      direction,
    },
  }
}
