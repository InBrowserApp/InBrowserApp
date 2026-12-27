/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 48 })
const fields = ["assets", "debts", "cash", "due"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const blank = { assets: "", debts: "", cash: "", due: "" }
export const example = {
  assets: "150000",
  debts: "100000",
  cash: "30000",
  due: "45000",
}

export function calculate(input: Values, lang: string) {
  const invalid: Field[] = []
  const amounts: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    if (
      raw.length > 48 ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      invalid.push(key)
      continue
    }
    const text = raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(text, lang, {
      allowGrouping: !/^[+-]?[0٠०๐]/u.test(text),
    })
    const n = parsed.kind === "valid" ? new D(parsed.value) : null
    if (!n || n.lt(0)) invalid.push(key)
    else amounts[key] = n.abs()
  }
  const { assets, debts, cash, due } = amounts
  const subtotal = (cash ?? new D(0)).plus(due ?? 0)
  const excess = !!assets && subtotal.gt(assets)
  if (!assets || !debts) return { invalid, excess }
  const money = new Intl.NumberFormat(lang, { maximumFractionDigits: 15 })
  const multiples = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  function format(n: Decimal) {
    return money.format(n.toFixed() as `${number}`)
  }
  function ratio(n: Decimal, denominator: Decimal) {
    if (denominator.isZero()) return undefined
    const exact = n.div(denominator)
    const rounded = exact.toDecimalPlaces(4)
    if (rounded.isZero() && !exact.isZero())
      return "<" + multiples.format(0.0001) + "×"
    const mark = rounded.eq(1) && !exact.eq(1) ? (exact.lt(1) ? "<" : ">") : ""
    return mark + multiples.format(rounded.toFixed() as `${number}`) + "×"
  }
  const capital = assets.minus(debts)
  const direction: "equal" | "above" | "below" = capital.isZero()
    ? "equal"
    : capital.gt(0)
      ? "above"
      : "below"
  const liquid = cash && due && !excess ? subtotal : undefined
  return {
    invalid,
    excess,
    result: {
      current: ratio(assets, debts),
      capital: format(capital),
      direction,
      quick: liquid && ratio(liquid, debts),
      liquid: liquid && format(liquid),
    },
  } as const
}
