/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 100 })
export const fields = [
  "boardW",
  "boardH",
  "printW",
  "printH",
  "overlap",
  "extra",
] as const
export type Field = (typeof fields)[number]
export type Unit = "cm" | "in"
export type Measurements = Record<Field, { text: string; unit: Unit }>
export function measurements(example: boolean, lang: string): Measurements {
  const cm = (text: string) => ({
    text: example ? text : "",
    unit: "cm" as const,
  })
  return {
    boardW: cm("30"),
    boardH: cm("40"),
    printW: cm("20"),
    printH: cm("30"),
    overlap: cm((0.3).toLocaleString(lang)),
    extra: cm(""),
  }
}
export function format(n: Decimal, lang: string, useGrouping = true) {
  const precision =
    n.gt(0) && n.lt("0.00001")
      ? { maximumSignificantDigits: 3 }
      : { maximumFractionDigits: 5 }
  return new Intl.NumberFormat(lang, { ...precision, useGrouping }).format(
    n.toFixed() as `${number}`
  )
}
export function calculate(values: Measurements, unit: Unit, lang: string) {
  const errors: Partial<Record<Field, "positive" | "negative">> = {}
  const display = {} as Record<Field, string>
  const fromCm = (n: Decimal) => (unit === "in" ? n.div("2.54") : n)
  function read(key: Field) {
    const { text, unit: source } = values[key]
    display[key] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const optional = key === "extra" || key === "overlap"
    if (!raw) return optional ? new D(0) : undefined
    const parsed =
      raw.length <= 20 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)

      if (n.gt(0) || (optional && n.isZero())) {
        const cm = source === "cm" ? n : n.mul("2.54")
        if (source !== unit) display[key] = format(fromCm(cm), lang, false)
        return cm
      }
    }
    errors[key] = optional ? "negative" : "positive"
    return undefined
  }
  const boardW = read("boardW")
  const boardH = read("boardH")
  const printW = read("printW")
  const printH = read("printH")
  const overlap = read("overlap")
  const extra = read("extra")
  const invalid = (problem?: "fit" | "covered" | "offset" | "border") => ({
    display,
    errors,
    problem,
    result: undefined,
  })
  if (!boardW || !boardH || !printW || !printH || !overlap || !extra)
    return invalid()
  if (printW.gt(boardW) || printH.gt(boardH)) return invalid("fit")
  const doubleOverlap = overlap.mul(2)
  const width = printW.minus(doubleOverlap)
  const height = printH.minus(doubleOverlap)
  if (width.lte(0) || height.lte(0)) return invalid("covered")
  const sides = boardW.minus(width).div(2)
  const top = boardH.minus(height).minus(extra).div(2)
  if (top.lt(overlap) || (extra.gt(0) && top.isZero())) return invalid("offset")
  if (sides.isZero() || top.isZero()) return invalid("border")
  return {
    display,
    errors,
    problem: undefined,
    result: {
      width: fromCm(width),
      height: fromCm(height),
      sides: fromCm(sides),
      top: fromCm(top),
      bottom: fromCm(top.plus(extra)),
      boardW: fromCm(boardW),
      boardH: fromCm(boardH),
    },
  }
}
