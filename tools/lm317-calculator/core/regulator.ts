import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const reference = new D("1.25")
const limits = {
  target: [1.25, 37],
  r1: [100, 1000],
  r2: [0, 30000],
  adj: [0, 100],
} as const
export type Field = keyof typeof limits
export type Values = Record<Field, string>
export type Mode = "findR" | "findV"

// Include the next decade to handle the gap above 91.
const e24 = [
  10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56,
  62, 68, 75, 82, 91, 100,
]
function nearest(value: Decimal) {
  const scale = new D(10).pow(value.e - 1)
  const n = value.div(scale)
  const i = e24.findIndex((v) => n.lte(v))
  const upper = e24[i]!
  const lower = e24[i - 1] ?? upper
  return scale.mul(n.mul(2).lte(lower + upper) ? lower : upper)
}

export function calculate(values: Values, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "precision" | `${Field}Error`>> = {}
  function read(k: Field) {
    const raw = values[k].trim()
    if (!raw) return
    const parsed =
      raw.length <= 32
        ? parseDecimalText(
            raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    if (
      parsed?.kind !== "valid" ||
      !/^[+-]?\d+(?:\.\d{0,3})?$/.test(parsed.value)
    ) {
      errors[k] = "precision"
      return
    }
    const n = new D(parsed.value)
    const [min, max] = limits[k]
    if (n.gte(min) && n.lte(max)) return n
    errors[k] = `${k}Error`
    return undefined
  }
  const r1 = read("r1")
  const adj = read("adj")
  const given = read(mode === "findR" ? "target" : "r2")
  if (!r1 || !adj || !given) return { errors }
  const current = reference.mul(1000).div(r1)
  // Scale by R1 so a small division error cannot change a tie or a range check.
  const drop = reference.plus(adj.mul(r1).div(1000000))
  const ideal =
    mode === "findR" ? given.minus(reference).mul(r1).div(drop) : undefined
  const part = ideal && !ideal.isZero() ? nearest(ideal) : undefined
  const resistance = part ?? ideal ?? given
  const scaled = reference.mul(r1).plus(resistance.mul(drop))
  const output = scaled.div(r1)
  const delta = part ? scaled.minus(given.mul(r1)).div(r1) : undefined
  return {
    errors,
    result: {
      current,
      ideal,
      part,
      output,
      delta,
      short: resistance.isZero(),
      outside: scaled.gt(r1.mul(37)),
      load: current.lt(10),
    },
  }
}
