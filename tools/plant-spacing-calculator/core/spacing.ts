/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const cm = { cm: 1, m: 100, ft: 30.48, in: 2.54 }
export type Unit = keyof typeof cm
export const units = Object.keys(cm) as Unit[]
export const fields = ["length", "width", "plant", "row"] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, { text: string; unit: Unit }>
const D = Decimal.clone({ precision: 40 })

export function calculate(input: Inputs, lang: string) {
  const errors = new Set<Field>()
  function measure(key: Field) {
    const { text, unit } = input[key]
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed = parseDecimalText(
      raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^\+?\d{1,6}(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      const value = new D(parsed.value)
      if (value.gt(0)) return value.times(cm[unit])
    }
    errors.add(key)
    return undefined
  }
  const length = measure("length"),
    width = measure("width"),
    plant = measure("plant"),
    row = measure("row") ?? plant
  if (!length || !width || !plant || !row || errors.size) return { errors }
  const perRow = length.divToInt(plant),
    rows = width.divToInt(row)
  const total = perRow.times(rows)
  if (total.isZero()) return { errors, empty: true }
  // Center the grid, reserving at least half an interval at each edge.
  const end = length.minus(perRow.minus(1).times(plant)).div(2)
  const side = width.minus(rows.minus(1).times(row)).div(2)
  const imperial = fields.every(
    (key) => !input[key].text.trim() || ["ft", "in"].includes(input[key].unit)
  )
  const unit = imperial ? "in" : "cm"
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const show = (value: Decimal) =>
    formatter.format(value.toFixed() as `${number}`)
  const distance = (value: Decimal) => show(value.div(cm[unit])) + " " + unit
  const result = {
    total: show(total),
    perRow: show(perRow),
    rows: show(rows),
    end: distance(end),
    side: distance(side),
  }
  // Skip plots whose markers would merge at phone size.
  const scale = Math.min(280 / length.toNumber(), 160 / width.toNumber())
  const dx = plant.toNumber(),
    dy = row.toNumber()
  const interval = Math.min(dx, dy)
  const diagram =
    scale * interval >= 5
      ? {
          width: length.toNumber(),
          height: width.toNumber(),
          x: end.toNumber(),
          y: side.toNumber(),
          dx,
          dy,
          radius: interval * 0.2,
          columns: perRow.toNumber(),
          count: total.toNumber(),
        }
      : undefined
  return { errors, result, diagram }
}
