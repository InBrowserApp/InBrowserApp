import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 120 })
const meters = { cm: "0.01", mm: "0.001", m: "1", in: "0.0254", ft: "0.3048" }
export type Unit = keyof typeof meters
export const units = Object.keys(meters) as Unit[]
export const fields = ["length", "width", "height", "quantity"] as const
type Field = (typeof fields)[number]
export type Row = Record<Field, string> & { unit: Unit }
export const limit = 100
export const blank: Row = {
  length: "",
  width: "",
  height: "",
  quantity: "1",
  unit: "cm",
}

function measure(row: Row, lang: string) {
  const errors: Field[] = []
  const numbers: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = row[key].trim()
    if (!raw) continue
    if (raw.length > 16) return { errors: [key], tooLong: true }
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const value =
      parsed.kind === "valid" && !/e/i.test(raw) ? new D(parsed.value) : null
    if (!value?.gt(0) || (key === "quantity" && !value.isInteger()))
      errors.push(key)
    else numbers[key] = value
  }
  const { length, width, height, quantity } = numbers
  if (!length || !width || !height || !quantity) return { errors }
  const volume = length
    .mul(width)
    .mul(height)
    .mul(quantity)
    .mul(new D(meters[row.unit]).pow(3))
  return { errors, volume, quantity }
}

export function calculate(rows: Row[], lang: string) {
  const groups = rows.map((row) => measure(row, lang))
  let volume = new D(0)
  let count = new D(0)
  for (const group of groups) {
    if (!group.volume || !group.quantity) return { groups }
    volume = volume.add(group.volume)
    count = count.add(group.quantity)
  }
  return {
    groups,
    total: {
      volume,
      feet: volume.div(new D(meters.ft).pow(3)),
      count: count.toFixed(),
    },
  }
}

export function paste(text: string, unit: Unit, room: number, lang: string) {
  const rows: Row[] = []
  for (const [line] of text.matchAll(/[^\r\n]+/g)) {
    if (rows.length === room) return "limit"
    const cells = line.split("\t")
    if (cells.length !== 4) return "pasteError"
    const [length, width, height, quantity] = cells.map((s) =>
      s.replace(/\p{Bidi_Control}/gu, "").trim()
    ) as [string, string, string, string]
    const row = { length, width, height, quantity, unit }
    const group = measure(row, lang)
    if (!group.volume) return group.tooLong ? "tooLong" : "pasteError"
    rows.push(row)
  }
  return rows
}

export function format(n: Decimal, lang: string) {
  const rounded = n.toSignificantDigits(9)
  const formatted = rounded.toNumber().toLocaleString(lang, {
    maximumSignificantDigits: 9,
    useGrouping: false,
    notation: rounded.e < -5 || rounded.e >= 10 ? "scientific" : "standard",
  })
  return n.eq(rounded) ? formatted : "≈ " + formatted
}
