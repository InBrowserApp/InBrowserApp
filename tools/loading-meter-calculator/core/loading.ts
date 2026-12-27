import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 60 })
export const fields = ["length", "width", "quantity", "stack"] as const
type Field = (typeof fields)[number]
export type Row = Record<Field, string>
export const initial: Row = {
  length: "120",
  width: "80",
  quantity: "1",
  stack: "1",
}

function read(text: string, lang: string, whole = false) {
  const raw = text.trim()
  if (raw.length > 12 || /e/i.test(raw)) return
  const result = parseDecimalText(raw, lang, { allowGrouping: false })
  if (result.kind !== "valid") return
  const n = new D(result.value)
  return n.gt(0) && (!whole || n.isInteger()) ? n : undefined
}

export function calculate(rows: Row[], reference: string, lang: string) {
  const width = read(reference, lang)
  const invalidWidth = !width && !!reference.trim()
  let pallets = new D(0)
  let positions = new D(0)
  let area = new D(0)
  const groups = rows.map((row) => {
    const errors: Field[] = []
    const values: Partial<Record<Field, Decimal>> = {}
    for (const key of fields) {
      const n = read(row[key], lang, key === "quantity" || key === "stack")
      if (n) values[key] = n
      else if (row[key].trim()) errors.push(key)
    }
    const { length, width: breadth, quantity, stack } = values
    if (!length || !breadth || !quantity || !stack || !width) return { errors }
    const count = quantity.div(stack).ceil()
    const footprint = count.mul(length).mul(breadth).div(10000)
    pallets = pallets.add(quantity)
    positions = positions.add(count)
    area = area.add(footprint)
    return { errors, ldm: footprint.mul(100).div(width) }
  })
  const total =
    width && groups.every((group) => group.ldm)
      ? { count: pallets, positions, area, total: area.mul(100).div(width) }
      : undefined
  return { invalidWidth, groups, total }
}
export function format(n: Decimal, lang: string, digits = 6) {
  const rounded = n.toSignificantDigits(digits)
  const formatted = rounded.toNumber().toLocaleString(lang, {
    maximumSignificantDigits: digits,
    useGrouping: false,
    notation: rounded.e < -5 || rounded.e >= 14 ? "scientific" : "standard",
  })
  return n.eq(rounded) ? formatted : "≈ " + formatted
}
