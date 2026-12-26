/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 100 })
export const fields = [
  "track",
  "drop",
  "width",
  "fullness",
  "allowance",
  "repeat",
] as const
export type Field = (typeof fields)[number]
export type Unit = "cm" | "in"
export type Measurements = Record<Field, { text: string; unit: Unit }>
export function measurements(example: boolean): Measurements {
  const cm = (text: string) => ({
    text: example ? text : "",
    unit: "cm" as const,
  })
  return {
    track: cm("200"),
    drop: cm("220"),
    width: cm("135"),
    fullness: cm("2"),
    allowance: cm("30"),
    repeat: cm(""),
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
  const errors: Partial<Record<Field, "positive" | "negative" | "minimum">> = {}
  const display = {} as Record<Field, string>
  const fromCm = (n: Decimal) => (unit === "in" ? n.div("2.54") : n)
  function read(key: Field) {
    const { text, unit: source } = values[key]
    display[key] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const optional = key === "repeat" || key === "allowance"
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
      if (key === "fullness") {
        if (n.gte(1)) return n
      } else if (n.gt(0) || (optional && n.isZero())) {
        const cm = source === "cm" ? n : n.mul("2.54")
        if (source !== unit) display[key] = format(fromCm(cm), lang, false)
        return cm
      }
    }
    errors[key] =
      key === "fullness" ? "minimum" : optional ? "negative" : "positive"
    return undefined
  }
  const track = read("track"),
    drop = read("drop"),
    width = read("width"),
    fullness = read("fullness"),
    allowance = read("allowance"),
    repeat = read("repeat")
  if (!track || !drop || !width || !fullness || !allowance || !repeat)
    return { display, errors }
  const flat = track.mul(fullness)
  const pieces = flat.div(width).ceil()
  const length = drop.plus(allowance)
  const cut = repeat.isZero() ? length : length.div(repeat).ceil().mul(repeat)
  const total = cut.mul(pieces)
  const buy = (cm: string) =>
    total.div(cm).toDecimalPlaces(2, Decimal.ROUND_CEIL)
  return {
    display,
    errors,
    result: {
      flat: fromCm(flat),
      pieces,
      cut: fromCm(cut),
      m: buy("100"),
      yd: buy("91.44"),
    },
  }
}
