/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
export const blank = { price: "", past: "", future: "" }
export const example = { price: "60", past: "3", future: "4" }
export type Field = keyof typeof blank
export const periods = ["past", "future"] as const

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive">> = {}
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
    if (key === "price" && n.lte(0)) {
      errors.price = "positive"
      return
    }
    return n.isZero() ? new D(0) : n
  }
  const price = read("price"),
    past = read("past"),
    future = read("future")
  if (!price || (!past && !future)) return { errors }
  function format(n: Decimal, style: "decimal" | "percent") {
    return new Intl.NumberFormat(lang, {
      style,
      maximumFractionDigits: 4,
      notation:
        !n.isZero() && n.abs().lt(style === "percent" ? "0.000001" : "0.0001")
          ? "scientific"
          : "standard",
    }).format(n.toFixed() as `${number}`)
  }
  const measure = (eps: Decimal | undefined) => {
    if (!eps) return
    const yieldText = format(eps.div(price), "percent")
    if (eps.gt(0))
      return {
        multiple: format(price.div(eps), "decimal") + "×",
        yield: yieldText,
      }
    return {
      note: eps.isZero() ? ("zero" as const) : ("loss" as const),
      yield: yieldText,
    }
  }
  return { errors, result: { past: measure(past), future: measure(future) } }
}
