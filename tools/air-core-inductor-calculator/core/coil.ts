import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 60 })
export const lengths = { mm: 1, cm: 10, in: "25.4" }
export const units = { nH: "0.001", µH: 1, mH: 1000 }
export type Field = "diameter" | "length" | "turns" | "target"
export type Settings = Record<Field, string> & {
  dimensions: keyof typeof lengths
  unit: keyof typeof units
  solve: "turns" | "inductance"
}
export const example: Settings = {
  diameter: "1",
  length: "1",
  turns: "20",
  target: "10",
  dimensions: "in",
  unit: "µH",
  solve: "inductance",
}

export function calculate(s: Settings, lang: string) {
  const errors = new Set<Field>()
  function read(k: Field) {
    const raw = s[k].trim()
    if (!raw) return
    const p =
      raw.length <= 20
        ? parseDecimalText(
            raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    if (p?.kind === "valid" && /^\d+(?:\.\d{0,4})?$/.test(p.value)) {
      const n = new D(p.value)
      if (n.gt(0) && n.lte(100000) && (k !== "turns" || n.isInteger())) return n
    }
    errors.add(k)
    return undefined
  }
  const diameter = read("diameter")
  const length = read("length")
  const inverse = s.solve === "turns"
  const known = read(inverse ? "target" : "turns")
  if (!diameter || !length || !known) return { errors }
  // Keep the inch conversion in the denominator so exact turns stay integral.
  const scale = lengths[s.dimensions]
  const r = diameter.mul(scale).div(2)
  const l = length.mul(scale)
  const denominator = r.mul(9).plus(l.mul(10)).mul("25.4").mul(units[s.unit])
  const square = r.mul(r)
  const inductance = (n: Decimal) => n.mul(n).mul(square).div(denominator)
  const turns = inverse ? known.mul(denominator).div(square).sqrt() : known
  const lower = turns.floor()
  const options = inverse
    ? [lower, turns.ceil()]
        .filter((n, i) => n.gt(0) && (!i || !n.eq(lower)))
        .map((n) => ({
          turns: n.toNumber(),
          inductance: inductance(n).toNumber(),
        }))
    : []
  return {
    errors,
    result: {
      value: (inverse ? turns : inductance(turns)).toNumber(),
      options,
      short: length.mul(5).lte(diameter.mul(2)),
      low: turns.lt(1),
    },
  }
}
