/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const blank = { operating: "", capex: "", revenue: "", market: "" }
export const example = {
  operating: "150",
  capex: "(30)",
  revenue: "800",
  market: "2400",
}
export type Field = keyof typeof blank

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

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive">> = {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return
    const n = amount(raw, lang)
    if (!n) errors[k] = "invalid"
    else if ((k === "market" || k === "revenue") && n.lte(0))
      errors[k] = "positive"
    else return n
    return
  }
  const operating = read("operating"),
    capex = read("capex")?.abs(),
    revenue = read("revenue"),
    market = read("market")
  if (!operating || !capex) return { errors }
  const fcf = operating.minus(capex)
  const amounts = new Intl.NumberFormat(lang, { maximumFractionDigits: 15 })
  const format = (n: Decimal) => amounts.format(n.toFixed() as `${number}`)
  const total = format(fcf)
  function ratio(base: Decimal | undefined) {
    if (!base) return
    const value = fcf.div(base)
    return new Intl.NumberFormat(lang, {
      style: "percent",
      maximumFractionDigits: 4,
      notation:
        !value.isZero() && value.abs().lt("0.000001")
          ? "scientific"
          : "standard",
    }).format(value.toFixed() as `${number}`)
  }
  return {
    errors,
    result: {
      total,
      equation: format(operating) + " − " + format(capex) + " = " + total,
      margin: ratio(revenue),
      yield: ratio(market),
    },
  }
}
