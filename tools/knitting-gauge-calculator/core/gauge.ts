import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const sample = {
  stitches: "18",
  width: "10",
  rows: "24",
  height: "10",
  goalWidth: "52",
  goalHeight: "75",
  repeat: "",
}
export type Field = keyof typeof sample
// With up to 24 digits per input, products need at most 48 digits.
// Keep extra precision for division near a half-repeat boundary.
const D = Decimal.clone({ precision: 100 })
export function calculate(values: typeof sample, lang: string) {
  const errors: Partial<Record<Field, "positive" | "whole">> = {}
  function read(key: Field) {
    const raw = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            {
              allowGrouping: false,
            }
          )
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) && (key !== "repeat" || n.isInteger())) return n
    }
    errors[key] = key === "repeat" ? "whole" : "positive"
    return undefined
  }
  function axis(
    count: Decimal | undefined,
    span: Decimal | undefined,
    target: Decimal | undefined,
    multiple = new D(1)
  ) {
    if (!count || !span || !target) return
    const repeats = target.times(count).div(span.times(multiple)).round()
    const total = D.max(1, repeats).times(multiple)
    return {
      total: total.toFixed(),
      size: total.times(span).div(count).toFixed(2),
    }
  }
  const repeat = read("repeat")
  const across = axis(
    read("stitches"),
    read("width"),
    read("goalWidth"),
    repeat
  )
  const down = axis(read("rows"), read("height"), read("goalHeight"))
  return { errors, across: errors.repeat ? undefined : across, down }
}
