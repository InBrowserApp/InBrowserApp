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
const D = Decimal.clone({ precision: 40 })

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, "positive" | "limit">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 16 && !/[eE]/.test(raw)
        ? parseDecimalText(
            raw,
            key === "sensitivity" && raw.includes(".") ? "en" : lang,
            { allowGrouping: key !== "sensitivity" }
          )
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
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
