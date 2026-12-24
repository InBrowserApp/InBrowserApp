/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const dimensions = ["thickness", "width", "length"] as const
type Dimension = (typeof dimensions)[number]
export type Field = Dimension | "count"
const mm = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 }
export type Units = Record<Dimension, keyof typeof mm>
export const imperial: Units = { thickness: "in", width: "in", length: "ft" }
export type Board = Record<Field, string> & { id: number }
export const sample: Board[] = [
  { id: 1, thickness: "1", width: "6", length: "8", count: "3" },
  { id: 2, thickness: "5/4", width: "8", length: "6", count: "2" },
]
export const blank = { thickness: "", width: "", length: "", count: "1" }
const D = Decimal.clone({ precision: 96 })
const cubicMmPerBF = new D(2359737.216)
const cubicMmPerFoot = cubicMmPerBF.times(12)

function decimal(raw: string, lang: string) {
  if (!raw || raw.length > 12 || /[eE]/.test(raw)) return
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new D(parsed.value) : undefined
}
function measure(raw: string, lang: string) {
  if (!raw.includes("/")) return decimal(raw, lang)
  if (raw.length > 12) return
  const match = /^(?:(\p{Nd}+) +)?(\p{Nd}+)\/(\p{Nd}+)$/u.exec(raw)
  if (!match) return
  const whole = decimal(match[1] ?? "0", lang)
  const n = decimal(match[2]!, lang)
  const d = decimal(match[3]!, lang)
  if (
    !whole ||
    !n ||
    !d ||
    ![2, 4, 8, 16, 32, 64].includes(d.toNumber()) ||
    (match[1] && n.gte(d))
  )
    return
  return whole.plus(n.div(d))
}
export function calculate(
  boards: Board[],
  units: Units,
  priceText: string,
  lang: string
) {
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 5 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
  const display = (n: Decimal) =>
    (n.lt(0.01) ? small : format).format(n.toFixed() as `${number}`)
  const price = decimal(priceText.trim(), lang)
  const priceError = !!priceText.trim() && !price?.gt(0)
  let total = new D(0)
  const rows = boards.map((board) => {
    const errors: Partial<Record<Field, "invalid" | "integer">> = {}
    let volume = new D(1)
    for (const key of dimensions) {
      const raw = board[key].trim()
      const value = measure(raw.replace("⁄", "/"), lang)
      if (!value?.gt(0)) {
        if (raw) errors[key] = "invalid"
        volume = new D(0)
      } else volume = volume.times(value).times(mm[units[key]])
    }
    const count = decimal(board.count.trim(), lang)
    if (!count?.isInteger() || count.lt(1) || count.gt(1000000)) {
      if (board.count.trim()) errors.count = "integer"
      return { errors }
    }
    if (volume.isZero()) return { errors }
    const subtotal = volume.times(count)
    total = total.plus(subtotal)
    return { errors, bf: display(subtotal.div(cubicMmPerBF)) }
  })
  if (rows.some((row) => !row.bf)) return { rows, priceError, result: null }
  // Apply the price before division to keep half-cent boundaries exact.
  const cost =
    price && !priceError
      ? new Intl.NumberFormat(lang, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(total.times(price).div(cubicMmPerBF).toFixed() as `${number}`)
      : undefined
  return {
    rows,
    priceError,
    result: {
      bf: display(total.div(cubicMmPerBF)),
      ft: display(total.div(cubicMmPerFoot)),
      metric: display(total.div(1e9)),
      cost,
    },
  }
}
