/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 50 })
export type Mode = "yield" | "targetTds"
export type Field = "dose" | "mass" | "tds" | "target"
export type Values = Record<Field, string>

export function percentText(text: string) {
  return text
    .replace(/[\u061c\u200e\u200f\u2066-\u2069]/g, "")
    .trim()
    .replace(/^[%٪％]|[%٪％]$/, "")
    .trim()
}

export function calculate(values: Values, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "weightError" | "percentError">> = {}
  function read(key: Field) {
    const percent = key === "tds" || key === "target"
    const text = values[key]
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const raw = percent ? percentText(text) : text
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,12}(?:\.\d{0,8})?$/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (percent ? n.lte(100) : n.gt(0)) return n
    }
    errors[key] = percent ? "percentError" : "weightError"
    return
  }
  const dose = read("dose")
  const mass = read("mass")
  const measured = mode === "yield"
  const percent = read(measured ? "tds" : "target")
  if (!dose || !mass || !percent) return { errors }
  const [source, destination] = measured ? [mass, dose] : [dose, mass]
  const solids = percent.times(source).div(100)
  if (solids.gt(dose) || solids.gt(mass)) return { errors, impossible: true }
  const answer = solids.times(100).div(destination)
  return { errors, result: { solids, answer } }
}

export function format(n: Decimal, lang: string) {
  return new Intl.NumberFormat(
    lang,
    n.gt(0) && n.lt("0.0001")
      ? { notation: "scientific", maximumSignificantDigits: 3 }
      : n.gt(0) && n.lt("0.01")
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: 2 }
  ).format(n.toFixed() as `${number}`)
}
