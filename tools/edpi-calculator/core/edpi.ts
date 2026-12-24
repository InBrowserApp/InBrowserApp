/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Field = "dpi" | "sensitivity" | "target"
export const example = {
  dpi: "800",
  sensitivity: "0.4",
  target: "1600",
  percent: false,
}
const D = Decimal.clone({ precision: 72 })

function parse(raw: string, lang: string, key: Field) {
  if (raw.length > 32 || /[eE]/.test(raw)) return
  const options = { allowGrouping: key !== "sensitivity" }
  let parsed = parseDecimalText(raw, lang, options)
  // Game settings often use a decimal point even in comma-decimal locales.
  if (key === "sensitivity" && parsed.kind === "invalid" && raw.includes(".")) {
    parsed = parseDecimalText(raw, "en", options)
  }
  return parsed.kind === "valid" ? new D(parsed.value) : undefined
}

export function switchFormat(input: typeof example, lang: string) {
  const percent = !input.percent
  const n = parse(input.sensitivity.trim(), lang, "sensitivity")
  const scaled = n?.mul(percent ? 100 : 0.01)
  return {
    ...input,
    percent,
    sensitivity: scaled
      ? new Intl.NumberFormat(lang, {
          useGrouping: false,
          maximumFractionDigits: 34,
        }).format(scaled.toFixed() as `${number}`)
      : input.sensitivity,
  }
}

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, "positive" | "limit">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const n = parse(raw, lang, key)
    const percent = input.percent && key === "sensitivity"
    if (n?.gt(0) && (!percent || n.lte(100))) return n
    errors[key] = percent ? "limit" : "positive"
    return undefined
  }
  const dpi = read("dpi"),
    sensitivity = read("sensitivity"),
    target = read("target")
  const product = dpi && sensitivity ? dpi.mul(sensitivity) : undefined
  const edpi = input.percent ? product?.div(100) : product
  const match = target ? product?.div(target) : undefined
  const unavailable = input.percent && !!match?.gt(100)
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
  function display(value: Decimal) {
    return format.format(value.toFixed() as `${number}`)
  }
  return {
    errors,
    edpi: edpi && display(edpi),
    match: match && !unavailable ? display(match) : undefined,
    unavailable,
  }
}
