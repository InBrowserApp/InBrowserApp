/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const lengths = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
}
export const yields = { L: 0.001, "ft³": 0.028316846592 }
export const volumes = { "m³": 1, "yd³": 0.764554857984, "ft³": yields["ft³"] }
type Dimension = "width" | "rise" | "tread" | "top"
export type Field = Dimension | "count" | "extra" | "yield"
export type Input = Record<Field, string> & {
  units: Record<Dimension, keyof typeof lengths> & {
    yield: keyof typeof yields
  }
}
export const blank: Input = {
  count: "",
  width: "",
  rise: "",
  tread: "",
  top: "",
  extra: "0",
  yield: "",
  units: { width: "cm", rise: "cm", tread: "cm", top: "cm", yield: "L" },
}
export const example: Input = {
  ...blank,
  count: "3",
  width: "100",
  rise: "15",
  tread: "30",
  top: "70",
  extra: "10",
  yield: "20",
}
// Keep mixed-unit products exact through division by the bag yield.
const D = Decimal.clone({ precision: 96 })

export function calculate(input: Input, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "positive" | "integer" | "percent">
  > = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length > 12 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(
            raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "count") {
      if (n.lt(1) || n.gt(100) || !n.isInteger()) errors[key] = "integer"
    } else if (key === "extra") {
      if (n.lt(0) || n.gt(100)) errors[key] = "percent"
    } else if (n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n
  }
  function dimension(key: Dimension) {
    return read(key)?.times(lengths[input.units[key]])
  }
  const count = read("count")?.toNumber()
  const width = dimension("width")
  const rise = dimension("rise")
  const tread = dimension("tread")
  const top = dimension("top") ?? tread
  const extra = read("extra")
  const perBag = read("yield")?.times(yields[input.units.yield])
  if (
    !count ||
    !width ||
    !rise ||
    !top ||
    !extra ||
    (!tread && count > 1) ||
    Object.keys(errors).length
  )
    return { errors, result: null }
  // Each lower tread sits on a block 1, 2, ... n-1 rises high.
  const lowerRun = (tread ?? top).times(count - 1)
  const height = rise.times(count)
  const run = lowerRun.plus(top)
  const net = width.times(height).times(lowerRun.div(2).plus(top))
  const order = net.times(extra.plus(100)).div(100)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  const display = (n: Decimal) =>
    (n.lt(0.01) ? small : format).format(n.toFixed() as `${number}`)
  const rows = Object.entries(volumes).map(([unit, factor]) => ({
    unit,
    net: display(net.div(factor)),
    order: display(order.div(factor)),
  }))
  const bags = perBag ? display(order.div(perBag).ceil()) : undefined
  return {
    errors,
    result: {
      rows,
      bags,
      height: display(height),
      run: display(run),
      count,
      step: (tread ?? top).toNumber(),
      rise: rise.toNumber(),
      top: top.toNumber(),
      fullRun: run.toNumber(),
      fullHeight: height.toNumber(),
    },
  }
}
