/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["initial", "final", "costs", "income"] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
const Amount = Decimal.clone({ precision: 80 })

export function calculate(inputs: Inputs, lang: string) {
  const errors = new Map<Field, "tooLong" | "positive" | "invalid">()
  function read(key: Field) {
    const raw = inputs[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      if (/^\+?\d{31}/.test(parsed.value)) {
        errors.set(key, "tooLong")
        return
      }
      const amount = new Amount(parsed.value)
      if (key !== "initial" || amount.gt(0)) return amount
    }
    errors.set(key, key === "initial" ? "positive" : "invalid")
    return undefined
  }
  const initial = read("initial"),
    final = read("final")
  const costs = read("costs") ?? 0,
    income = read("income") ?? 0
  if (!initial || !final || errors.size) return { errors }

  const totalCost = initial.plus(costs)
  const totalValue = final.plus(income)
  const profit = totalValue.minus(totalCost)
  const rate = profit.div(totalCost)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const show = (n: Decimal) => money.format(n.toFixed(2) as `${number}`)
  // Preserve small returns that would otherwise display as zero.
  const rounded = rate.toDP(4)
  const small = !rate.isZero() && rounded.isZero()
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    ...(small ? { maximumSignificantDigits: 2 } : { maximumFractionDigits: 2 }),
  })
  const display = small ? rate.toSD(2) : rounded
  const roi =
    (rate.eq(display) ? "" : "≈ ") +
    percent.format(display.toFixed() as `${number}`)
  return {
    errors,
    result: {
      roi,
      profit: show(profit),
      totalCost: show(totalCost),
      totalValue: show(totalValue),
      breakEven: show(Amount.max(0, totalCost.minus(income))),
    },
  }
}
