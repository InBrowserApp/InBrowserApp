/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

// Allow amounts at opposite scales and preserve the spread before rounding.
const D = Decimal.clone({ precision: 200 })
export const blank = {
  ebit: "",
  tax: "",
  nopat: "",
  start: "",
  end: "",
  average: "",
  wacc: "",
}
export type Field = keyof typeof blank
// Tax and averaging can add decimal places to the displayed amounts.
export function inputLimit(key: Field) {
  return key === "nopat" || key === "average" ? 64 : 48
}

export const example = {
  ebit: "150",
  tax: "20",
  nopat: "120",
  start: "900",
  end: "1100",
  average: "1000",
  wacc: "8",
}

export function calculate(
  input: typeof blank,
  direct: boolean,
  known: boolean,
  lang: string
) {
  const errors: Partial<
    Record<Field, "tooLong" | "invalid" | "rate" | "positive">
  > = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    if (text.length > inputLimit(key)) {
      errors[key] = "tooLong"
      return
    }
    const raw = readCell(text, lang)
    const value = raw ? new D(raw) : undefined
    if (!value || value.sd() > 15) {
      errors[key] = "invalid"
      return
    }
    if (key === "tax" && (value.lt(0) || value.gt(100))) {
      errors.tax = "rate"
      return
    }
    return value
  }
  const ebit = direct ? undefined : read("ebit")
  const tax = direct ? undefined : read("tax")
  const nopat = direct
    ? read("nopat")
    : ebit && tax && ebit.times(new D(100).minus(tax)).div(100)
  const start = known ? undefined : read("start")
  const end = known ? undefined : read("end")
  const average = known
    ? read("average")
    : start && end && start.plus(end).div(2)
  const wacc = read("wacc")
  if (average?.lte(0)) errors[known ? "average" : "end"] = "positive"
  if (!nopat || !average || Object.keys(errors).length) return { errors }
  function format(n: Decimal, kind: "amount" | "percent" | "points") {
    const small = n.abs().lt(kind === "percent" ? 0.001 : 0.1)
    return new Intl.NumberFormat(lang, {
      style: kind === "percent" ? "percent" : "decimal",
      signDisplay: kind === "points" ? "exceptZero" : "auto",
      ...(kind === "amount"
        ? { maximumSignificantDigits: 15, useGrouping: false }
        : small
          ? { maximumSignificantDigits: 3 }
          : { maximumFractionDigits: 2 }),
    }).format(n.toFixed() as `${number}`)
  }
  // Compare returns before division. Rounding ROIC first can hide a small spread.
  const spread =
    wacc && nopat.times(100).minus(wacc.times(average)).div(average)
  return {
    errors,
    result: {
      roic: format(nopat.div(average), "percent"),
      nopat: format(nopat, "amount"),
      average: format(average, "amount"),
      spread: spread && format(spread, "points"),
    },
    crossing: start?.lte(0) || end?.lte(0),
  }
}
