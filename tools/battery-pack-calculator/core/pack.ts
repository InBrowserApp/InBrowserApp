/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["voltage", "capacity", "series", "parallel"] as const
type Field = (typeof fields)[number]
export type InputValues = Record<Field, string> & { unit: "Ah" | "mAh" }
const D = Decimal.clone({ precision: 100 })
export function calculate(input: InputValues, lang: string) {
  const errors: Partial<Record<Field, "positive" | "whole">> = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed =
      raw.length <= (key === "capacity" ? 32 : 24) && !/e/i.test(raw)
        ? parseDecimalText(raw, lang === "th" ? "th-u-nu-thai" : lang, {
            allowGrouping: false,
          })
        : null
    let n = parsed?.kind === "valid" ? new D(parsed.value) : null
    // Bound capacity in Ah so switching units never invalidates a displayed value.
    if (n && key === "capacity") {
      if (input.unit === "mAh") n = n.div(1000)
      if (n.toFixed().length > 28) n = null
    }
    const count = key === "series" || key === "parallel"
    if (n?.gt(0) && (!count || n.isInteger())) return n
    errors[key] = count ? "whole" : "positive"
    return undefined
  }
  const voltage = read("voltage"),
    capacity = read("capacity"),
    s = read("series"),
    p = read("parallel")
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 60,
    useGrouping: false,
  }).format
  function display(n: Decimal) {
    return format(n.toFixed() as `${number}`)
  }
  const otherCapacity = capacity
    ? display(input.unit === "mAh" ? capacity : capacity.mul(1000))
    : input.capacity
  const state = { errors, otherCapacity }
  if (!voltage || !capacity || !s || !p) return { ...state, result: undefined }
  const volts = voltage.mul(s)
  const ah = capacity.mul(p)
  return {
    ...state,
    result: {
      code: s.toFixed() + "S" + p.toFixed() + "P",
      count: display(s.mul(p)),
      volts: display(volts) + " V",
      ah: display(ah) + " Ah",
      wh: display(volts.mul(ah)) + " Wh",
      columns: s.toNumber(),
      rows: p.toNumber(),
    },
  }
}
