/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const blank = { pe: "", price: "", eps: "", growth: "" }
export const modes = {
  direct: ["pe", "growth"],
  shares: ["price", "eps", "growth"],
} as const
export type Mode = keyof typeof modes
export type Field = keyof typeof blank
export const example = {
  direct: { ...blank, pe: "18", growth: "15" },
  shares: { ...blank, price: "90", eps: "5", growth: "15" },
}
const nonpositive = {
  pe: "multiple",
  price: "positive",
  eps: "earnings",
  growth: "increase",
} as const
const D = Decimal.clone({ precision: 110 })

export function calculate(
  input: typeof blank,
  mode: Mode,
  lang: string,
  editing?: Field
) {
  const errors: Partial<
    Record<Field, (typeof nonpositive)[Field] | "invalid" | "tooLong">
  > = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    if (text.length > 48) {
      errors[key] = "tooLong"
      return
    }
    if (key === editing && /^[+−－＋-]?[.,٫．，]?$/.test(text)) return
    const raw = readCell(
      key === "growth"
        ? text.replace(/^[%％٪]|[%％٪]$/u, "")
        : key === "pe"
          ? text.replace(/[x×]$/i, "")
          : text,
      lang
    )
    if (!raw) {
      errors[key] = "invalid"
      return
    }
    const n = new D(raw)
    if (n.gt(0)) return n
    if (key !== editing || !n.isZero()) errors[key] = nonpositive[key]
    return undefined
  }
  const growth = read("growth")
  const price = mode === "direct" ? read("pe") : read("price")
  const eps = mode === "direct" ? new D(1) : read("eps")
  if (!price || !eps || !growth) return { errors }
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const format = (n: Decimal) => fmt.format(n.toFixed() as `${number}`)
  return {
    errors,
    result: {
      peg: format(price.div(eps.times(growth))),
      pe: format(price.div(eps)) + "×",
      growth: new Intl.NumberFormat(lang, {
        style: "percent",
        maximumSignificantDigits: 10,
        useGrouping: false,
      }).format(growth.div(100).toFixed() as `${number}`),
    },
  }
}
