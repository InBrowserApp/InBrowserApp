/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = { width: "140", height: "112", count: "14", margin: "3" }
export type Field = keyof typeof example
export type Options = { unit: "in" | "cm"; over: "1" | "2" }
export const defaults: Options = { unit: "in", over: "1" }
// Leave room for products of two 24-character inputs and unit conversion.
const D = Decimal.clone({ precision: 100 })

export function calculate(
  input: typeof example,
  { unit, over }: Options,
  lang: string
) {
  const errors: Partial<
    Record<Field, "tooLong" | "number" | "positive" | "whole" | "nonnegative">
  > = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (raw.length > 24) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return undefined
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "margin") {
      if (n.gte(0)) return n.abs()
      errors[key] = "nonnegative"
    } else if (key === "count") {
      if (n.gt(0)) return n
      errors[key] = "positive"
    } else {
      if (n.isInteger() && n.gt(0)) return n
      errors[key] = "whole"
    }
    return undefined
  }
  const width = read("width"),
    height = read("height"),
    count = read("count"),
    margin = read("margin")
  if (!width || !height || !count || !margin) return { errors }

  // Keep lengths in cm multiplied by count until the last division.
  const design = [width, height].map((n) => n.times(over).times(2.54))
  const extra = margin
    .times(unit === "cm" ? 1 : 2.54)
    .times(count)
    .times(2)
  const cut = design.map((n) => n.plus(extra))
  const scale = D.max(...cut)
  const divisor = { in: count.times(2.54), cm: count }
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  function size(values: Decimal[], roundUp: boolean) {
    function pair(u: Options["unit"]) {
      return (
        values
          .map((v) => {
            const n = v.div(divisor[u])
            if (!roundUp && n.lt(0.005)) return "< " + format.format(0.01)
            return format.format(
              (roundUp
                ? n.toDecimalPlaces(2, D.ROUND_CEIL)
                : n.toDecimalPlaces(2)
              ).toString() as `${number}`
            )
          })
          .join(" × ") +
        " " +
        u
      )
    }
    return [pair(unit), pair(unit === "cm" ? "in" : "cm")] as const
  }
  return {
    errors,
    result: {
      cut: size(cut, true),
      design: size(design, false),
      w: cut[0]!.div(scale).toNumber(),
      h: cut[1]!.div(scale).toNumber(),
      inset: extra.div(scale).toNumber() / 2,
    },
  }
}
