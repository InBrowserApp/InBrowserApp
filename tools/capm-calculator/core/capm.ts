import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

const D = Decimal.clone({ precision: 64 })
export const blank = { riskFree: "", beta: "", market: "", premium: "" }
export type Field = keyof typeof blank
export type Mode = "market" | "premium"

export function calculate(
  input: typeof blank,
  mode: Mode,
  lang: string,
  editing?: Field
) {
  const errors: Field[] = []
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const value = raw.length <= 16 && readCell(raw, lang)
    if (value) return new D(value)
    if (key !== editing || !/^[+＋−－-]?[.,٫．，]?$/.test(raw)) errors.push(key)
  }
  const free = read("riskFree")
  const beta = read("beta")
  const assumption = read(mode)
  if (!free || !beta || !assumption) return { errors }
  const premium = mode === "market" ? assumption.minus(free) : assumption
  const market = free.plus(premium)
  const extra = beta.times(premium)
  const cost = free.plus(extra)
  return { errors, result: { cost, extra, premium, market } }
}
