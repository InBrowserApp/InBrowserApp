/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const blank = {
  net: "",
  interest: "",
  tax: "",
  ebit: "",
  da: "",
  revenue: "",
}
export const example = {
  net: "80",
  interest: "12",
  tax: "18",
  ebit: "110",
  da: "25",
  revenue: "900",
}
export type Field = keyof typeof blank
export type Start = "net" | "ebit"

function amount(raw: string, lang: string) {
  if (
    raw.length > 48 ||
    /e/i.test(raw) ||
    raw.replace(/\P{Nd}/gu, "").length > 15
  )
    return
  const text = raw
    .replaceAll("−", "-")
    .replace(/[０-９．，＋－（）]/g, (c) => c.normalize("NFKC"))
  const accounting = text.startsWith("(") && text.endsWith(")")
  const value = accounting ? text.slice(1, -1).trim() : text
  if (accounting && /^[+-]/.test(value)) return
  const parsed = parseDecimalText(value, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const n = new D(parsed.value)
  if (n.isZero()) return n.abs()
  return accounting ? n.negated() : n
}

export function calculate(input: typeof blank, start: Start, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "nonnegative" | "positive">> =
    {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return
    const n = amount(raw, lang)
    if (!n) errors[k] = "invalid"
    else if (k === "da" && n.lt(0)) errors[k] = "nonnegative"
    else if (k === "revenue" && n.lte(0)) errors[k] = "positive"
    else return n
    return
  }
  const base = read(start)
  const interest = start === "net" ? read("interest") : new D(0)
  const tax = start === "net" ? read("tax") : new D(0)
  const da = read("da")
  const revenue = read("revenue")
  if (!base || !interest || !tax || !da || errors.revenue) return { errors }
  const ebit = base.plus(interest).plus(tax)
  const total = ebit.plus(da)
  const amounts = new Intl.NumberFormat(lang, { maximumFractionDigits: 15 })
  const format = (n: Decimal) => amounts.format(n.toFixed() as `${number}`)
  function term(n: Decimal) {
    return (n.lt(0) ? " − " : " + ") + format(n.abs())
  }
  const ratio = revenue && total.div(revenue)
  const margin =
    ratio &&
    new Intl.NumberFormat(lang, {
      style: "percent",
      maximumFractionDigits: 4,
      notation:
        !ratio.isZero() && ratio.abs().lt("0.000001")
          ? "scientific"
          : "standard",
    }).format(ratio.toFixed() as `${number}`)
  return {
    errors,
    result: {
      total: format(total),
      ebit:
        start === "net"
          ? format(base) + term(interest) + term(tax) + " = " + format(ebit)
          : format(ebit),
      equation: format(ebit) + term(da) + " = " + format(total),
      margin,
    },
  }
}
