/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const blank = { ebit: "", interest: "", target: "" }
export const example = { ebit: "150000", interest: "30000", target: "3" }
export type Field = keyof typeof blank
export const fields = ["ebit", "interest", "target"] as const

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive" | "zero">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length > 48
        ? null
        : parseDecimalText(
            raw
              .replaceAll("−", "-")
              .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
    if (
      parsed?.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key !== "ebit" && n.lte(0)) {
      errors[key] = key === "interest" && n.isZero() ? "zero" : "positive"
      return
    }
    return n.isZero() ? new D(0) : n
  }
  const ebit = read("ebit"),
    interest = read("interest"),
    target = read("target")
  if (!ebit || !interest) return { errors }
  const standard = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  function format(n: Decimal) {
    if (n.isZero() || n.abs().gte("0.0001"))
      return standard.format(n.toFixed() as `${number}`)
    return new Intl.NumberFormat(lang, {
      maximumFractionDigits: 4,
      notation: "scientific",
    }).format(n.toFixed() as `${number}`)
  }
  function coverage(value: Decimal) {
    // Avoid rounding a shortfall or surplus into an apparent exact match.
    const rounded = value.abs().lt("0.0001")
      ? value.toSignificantDigits(5)
      : value.toDecimalPlaces(4)
    for (const limit of [target, new D(1)]) {
      if (!limit || rounded.cmp(limit) === value.cmp(limit)) continue
      const mark = value.eq(limit) ? "" : value.lt(limit) ? "<" : ">"
      const exact = new Intl.NumberFormat(lang, {
        maximumSignificantDigits: 15,
      })
      return mark + exact.format(limit.toFixed() as `${number}`) + "×"
    }
    return format(value) + "×"
  }
  const required = target?.times(interest)
  const difference = required && ebit.minus(required)
  const result = {
    ratio: coverage(ebit.div(interest)),
    required: required && format(required),
    surplus: difference?.gt(0) ? format(difference) : undefined,
    shortfall: difference?.lt(0) ? format(difference.abs()) : undefined,
    met: difference?.isZero(),
  }
  return { result, errors }
}
