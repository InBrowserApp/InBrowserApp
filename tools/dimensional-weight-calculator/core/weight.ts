import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = [
  "length",
  "width",
  "height",
  "divisor",
  "actual",
] as const
type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
const D = Decimal.clone({ precision: 100 })

export function calculate(input: Inputs, lang: string) {
  const errors = new Set<Field>()
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed = parseDecimalText(raw, lang)
    const number = parsed.kind === "valid" ? new D(parsed.value) : null
    if (number?.gt(0)) values[key] = number
    else errors.add(key)
  }
  const { length, width, height, divisor, actual } = values
  if (!length || !width || !height || !divisor) return { errors }
  const volume = length.times(width).times(height)
  const dim = volume.div(divisor)
  if (!actual) return { errors, dim }
  const difference = volume.cmp(actual.times(divisor))
  const basis =
    difference === 0 ? "equal" : difference > 0 ? "larger" : "heavier"
  return {
    errors,
    dim,
    chargeable: difference > 0 ? dim : actual,
    basis,
  } as const
}
