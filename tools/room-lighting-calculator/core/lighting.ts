/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Field = "area" | "lumens" | "factor" | "target" | "count"
export type Inputs = Record<Field, string> & {
  mode: "size" | "check"
  areaUnit: "m²" | "ft²"
  targetUnit: "lx" | "fc"
}
export const example: Inputs = {
  mode: "size",
  area: "20",
  areaUnit: "m²",
  target: "300",
  targetUnit: "lx",
  lumens: "1500",
  factor: "60",
  count: "7",
}
// Two 20-digit inputs divided by two tiny fractions can require 82 count digits.
const D = Decimal.clone({ precision: 128 })
const squareFoot = new D("0.09290304")
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, "positive" | "percent" | "integer">> = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length <= (key === "count" ? 96 : 20) && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang)
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      n &&
      n.gt(0) &&
      (key !== "factor" || n.lte(100)) &&
      (key !== "count" || n.isInteger())
    )
      return n
    errors[key] =
      key === "count" ? "integer" : key === "factor" ? "percent" : "positive"
    return undefined
  }
  const sizing = input.mode === "size"
  const area = read("area"),
    known = read(sizing ? "target" : "count"),
    lumens = read("lumens"),
    factor = read("factor")
  if (!area || !known || !lumens || !factor)
    return { errors, result: undefined }
  const metres = input.areaUnit === "m²" ? area : area.mul(squareFoot)
  const share = factor.div(100)
  // Keep the area conversion in the denominator until the final division.
  const divisor = input.targetUnit === "fc" ? share.mul(squareFoot) : share
  const required = sizing ? known.mul(metres).div(divisor) : null
  const count = required ? required.div(lumens).ceil() : known
  const installed = lumens.mul(count)
  const useful = installed.mul(share)
  const lux = useful.div(metres)
  const regular = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(n: Decimal) {
    return (n.lt(0.001) ? small : regular).format(n.toFixed() as `${number}`)
  }
  return {
    errors,
    result: {
      count: format(count),
      countInput: count.toFixed(),
      required: required ? format(required) + " lm" : null,
      installed: format(installed) + " lm",
      useful: format(useful) + " lm",
      lux: format(lux) + " lx",
      fc: format(lux.mul(squareFoot)) + " fc",
    },
  }
}
