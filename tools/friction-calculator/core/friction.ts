/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const fields = ["friction", "normal", "coefficient"] as const
export type Field = (typeof fields)[number]
export const units = {
  N: 1,
  kN: 1000,
  lbf: "4.4482216152605",
  kgf: 9.80665,
  mN: 0.001,
}
export type Unit = keyof typeof units
export const blank = { friction: "", normal: "", coefficient: "" }
export const defaults: Record<Exclude<Field, "coefficient">, Unit> = {
  friction: "N",
  normal: "N",
}
const D = Decimal.clone({ precision: 120 })

export function calculate(
  target: Field,
  input: typeof blank,
  selected: typeof defaults,
  lang: string
) {
  const errors: Partial<Record<Field, "invalid" | "tooLong">> = {}
  const factor = (key: Field) =>
    key === "coefficient" ? 1 : units[selected[key]]
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    if (text.length > 48) {
      errors[key] = "tooLong"
      return
    }
    const raw = readCell(text, lang)
    const value = raw === null ? null : new D(raw)
    if (!value || value.lt(0)) {
      errors[key] = "invalid"
      return
    }
    return value.mul(factor(key))
  }
  const a = read(target === "friction" ? "normal" : "friction")
  const b = read(target === "coefficient" ? "normal" : "coefficient")
  if (!a || !b) return { errors }
  if (target !== "friction" && b.isZero()) {
    return {
      errors,
      error: a.isZero() ? ("unknown" as const) : ("impossible" as const),
    }
  }
  const value =
    target === "friction"
      ? a.mul(b).div(factor(target))
      : a.div(b.mul(factor(target)))
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
  return { errors, result: fmt.format(value.toFixed() as `${number}`) }
}
