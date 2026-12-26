/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const initial = {
  cost: "",
  days: "365",
  start: "",
  end: "",
  average: "",
}
export const example = {
  cost: "60000",
  days: "90",
  start: "8000",
  end: "12000",
  average: "10000",
}
type Field = keyof typeof initial

export function calculate(input: typeof initial, known: boolean, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "invalidDays" | "zero">> = {}
  const group = new Intl.NumberFormat(lang)
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  function read(key: Field) {
    const text = input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      group.trim() ? text : text.replace(/[ \u00a0\u202f]/g, group),
      lang
    )
    if (parsed.kind === "empty") return
    if (
      parsed.kind === "valid" &&
      !/e/i.test(parsed.value) &&
      parsed.value.replace(/\D/g, "").length <= 15
    ) {
      const value = new D(parsed.value)
      if (key === "days" ? value.isInteger() && value.gt(0) : value.gte(0))
        return value
    }
    errors[key] = key === "days" ? "invalidDays" : "invalid"
    return undefined
  }
  const cost = read("cost")
  const days = read("days")
  let average
  if (known) average = read("average")
  else {
    const start = read("start"),
      end = read("end")
    if (start && end) average = start.plus(end).div(2)
  }
  if (average?.isZero()) errors[known ? "average" : "end"] = "zero"
  if (!cost || !days || !average || average.isZero()) return { errors }

  function format(value: Decimal, amount = false) {
    const digits = amount
      ? { maximumFractionDigits: 16 }
      : value.lt(1)
        ? { maximumSignificantDigits: 4 }
        : { maximumFractionDigits: 2 }
    return new Intl.NumberFormat(lang, digits).format(
      value.toFixed() as `${number}`
    )
  }
  return {
    errors,
    result: {
      cost: format(cost, true),
      days: format(days),
      average: format(average, true),
      turnover: format(cost.div(average)) + "×",
      // Compute independently of the rounded turnover shown on screen.
      dio: cost.isZero() ? null : format(average.times(days).div(cost)),
    },
  }
}
