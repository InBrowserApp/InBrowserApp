/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 80 })
export type Inputs = Record<"revenue" | "spend" | "margin", string>

export function calculate(inputs: Inputs, lang: string) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  const errors: Partial<Record<keyof Inputs, boolean>> = {}
  function read(key: keyof Inputs) {
    const parsed = parseDecimalText(inputs[key], locale, {
      allowGrouping: false,
    })
    if (parsed.kind === "empty") return
    if (parsed.kind === "valid") {
      const value = new D(parsed.value)
      if (
        key === "revenue"
          ? value.gte(0)
          : value.gt(0) && (key !== "margin" || value.lte(100))
      )
        return value.abs()
    }
    errors[key] = true
    return undefined
  }
  const revenue = read("revenue"),
    spend = read("spend"),
    margin = read("margin")?.div(100)
  if (!revenue || !spend) return { errors }
  const ratio = revenue.div(spend)
  const result = {
    multiple: display(ratio, lang, "multiple"),
    percent: display(ratio, lang, "percent"),
    details: margin
      ? {
          threshold: display(new D(1).div(margin), lang, "multiple"),
          required: display(spend.div(margin), lang, "amount"),
          remaining: display(
            revenue.times(margin).minus(spend),
            lang,
            "amount"
          ),
        }
      : null,
  }
  return { errors, result }
}

function display(
  value: Decimal,
  lang: string,
  kind: "multiple" | "percent" | "amount"
) {
  const percent = kind === "percent"
  // Keep small amounts visible, even when a rounded ROAS appears to break even.
  const places = Math.max(percent ? 4 : 2, 2 - value.e)
  const rounded = value.toDP(places)
  const prefix = value.eq(rounded) ? "" : "≈ "
  if (rounded.e > 20 || places > 20) {
    const shown = percent ? rounded.times(100) : rounded
    return (
      prefix +
      shown.toExponential() +
      (percent ? "%" : kind === "multiple" ? "×" : "")
    )
  }
  const format = new Intl.NumberFormat(lang, {
    style: percent ? "percent" : "decimal",
    maximumFractionDigits: percent ? places - 2 : places,
  })
  return (
    prefix +
    format.format(rounded.toFixed() as `${number}`) +
    (kind === "multiple" ? "×" : "")
  )
}
