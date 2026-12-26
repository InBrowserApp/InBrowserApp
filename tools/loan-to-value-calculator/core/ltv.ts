/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const fields = ["value", "first", "other", "target"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>
type Issue = "valueError" | "balanceError" | "targetError"

export function calculate(input: Values, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return key === "other" ? new Decimal(0) : null
    const parsed =
      raw.length <= 32 && !/e/i.test(raw)
        ? parseDecimalText(
            raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: key !== "target" }
          )
        : null
    if (parsed?.kind === "valid" && !/\.\d{3}/.test(parsed.value)) {
      const n = new Decimal(parsed.value)
      if (
        n.gte(0) &&
        n.lte(key === "target" ? 100 : 1e12) &&
        (key !== "value" || n.gt(0))
      )
        return n.abs()
    }
    errors[key] =
      key === "target"
        ? "targetError"
        : key === "value"
          ? "valueError"
          : "balanceError"
    return null
  }
  const value = read("value"),
    first = read("first"),
    other = read("other"),
    target = read("target")
  if (!value || !first || !other) return { errors, result: null }
  const total = first.plus(other)
  const equity = value.minus(total)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const ratio = (debt: Decimal) => {
    const r = debt.div(value)
    if (r.gt(0) && r.lt("0.0001")) return "<" + percent.format(0.0001)
    return percent.format(r.toFixed(4) as `${number}`)
  }
  const money = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  let comparison = null
  if (target) {
    // Rounding up could leave the debt above the chosen ratio.
    const limit = value
      .times(target)
      .div(100)
      .toDecimalPlaces(2, Decimal.ROUND_FLOOR)
    const difference = total.minus(limit)
    const adjustment: "repay" | "room" | "met" = difference.gt(0)
      ? "repay"
      : difference.lt(0)
        ? "room"
        : "met"
    comparison = {
      target: percent.format(target.div(100).toNumber()),
      ceiling: money(limit),
      adjustment,
      amount: money(difference.abs()),
    }
  }
  return {
    errors,
    result: {
      ltv: ratio(first),
      cltv: ratio(total),
      total: money(total),
      equity: money(equity),
      comparison,
    },
  }
}
