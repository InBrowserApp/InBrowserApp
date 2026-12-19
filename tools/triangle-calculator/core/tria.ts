import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const sides = ["a", "b", "c"] as const
export const angles = ["A", "B", "C"] as const
export const fields = [...sides, ...angles] as const
export type Field = (typeof fields)[number]
export type Input = Record<Field, string>
export const blank: Input = { a: "", b: "", c: "", A: "", B: "", C: "" }
export const example = { ...blank, a: "7", b: "10", A: "30" }
type Side = (typeof sides)[number]
export type Triangle = Record<Field | "area" | "perimeter", Decimal>
type Answer = {
  error?:
    | "angle"
    | "invalid"
    | "sum"
    | "needSide"
    | "inequality"
    | "impossible"
    | "excess"
  field?: Field
  results?: Triangle[]
}
// Extra precision keeps small differences in nearly flat triangles.
const D = Decimal.clone({ precision: 80 })
const degree = D.acos(-1).div(180)
function triangle({ a, b, c }: Record<Side, Decimal>): Triangle {
  const perimeter = a.add(b).add(c)
  const fourArea = perimeter
    .mul(perimeter.sub(a.mul(2)))
    .mul(perimeter.sub(b.mul(2)))
    .mul(perimeter.sub(c.mul(2)))
    .sqrt()
  const sumSquares = a.mul(a).add(b.mul(b)).add(c.mul(c))
  function angle(opposite: Decimal) {
    return D.atan2(fourArea, sumSquares.sub(opposite.mul(opposite).mul(2))).div(
      degree
    )
  }
  return {
    a,
    b,
    c,
    A: angle(a),
    B: angle(b),
    C: angle(c),
    area: fourArea.div(4),
    perimeter,
  }
}
export function calculate(input: Input, lang: string): Answer {
  const known: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    const text = input[k].trim()
    if (!text) continue
    const parsed =
      text.length > 16 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") return { error: "invalid", field: k }
    const n = new D(parsed.value)
    if (k === k.toUpperCase() && (n.lte(0) || n.gte(180)))
      return { error: "angle", field: k }
    if (n.lte(0)) return { error: "invalid", field: k }
    known[k] = n
  }
  const count = Object.keys(known).length
  if (count < 3) return {}
  if (count > 3) return { error: "excess" }
  const lengths = sides.filter((k) => known[k])
  if (!lengths.length) return { error: "needSide" }
  if (lengths.length === 3) {
    const { a, b, c } = known as Record<Side, Decimal>
    if (D.max(a, b, c).mul(2).gte(a.add(b).add(c)))
      return { error: "inequality" }
    return { results: [triangle({ a, b, c })] }
  }
  if (lengths.length === 1) {
    const total = D.sum(...angles.map((k) => known[k] ?? 0))
    if (total.gte(180)) return { error: "sum" }
    const sines = angles.map((k) =>
      (known[k] ?? new D(180).sub(total)).mul(degree).sin()
    )
    const given = lengths[0]!
    const scale = known[given]!.div(sines[sides.indexOf(given)]!)
    return {
      results: [
        triangle({
          a: sines[0]!.mul(scale),
          b: sines[1]!.mul(scale),
          c: sines[2]!.mul(scale),
        }),
      ],
    }
  }
  const i = angles.findIndex((k) => known[k])
  const angle = known[angles[i]!]!
  const radians = angle.mul(degree)
  const missing = sides.find((k) => !known[k])!
  function complete(length: Decimal) {
    return triangle({ ...known, [missing]: length } as Record<Side, Decimal>)
  }
  if (missing === sides[i]) {
    const a = known[lengths[0]!]!
    const b = known[lengths[1]!]!
    // Half-angle form of the cosine rule avoids cancellation for tiny included angles.
    const squared = a
      .minus(b)
      .pow(2)
      .plus(a.mul(b).mul(4).mul(radians.div(2).sin().pow(2)))
    return { results: [complete(squared.sqrt())] }
  }
  // SSA: intersect the ray with a circle of radius a. At 30° the height is exactly b/2.
  const a = known[sides[i]!]!
  const b = known[lengths.find((k) => k !== sides[i])!]!
  if (angle.gte(90) && a.lte(b)) return { error: "impossible" }
  const height = angle.eq(30) ? b.div(2) : b.mul(radians.sin())
  if (a.lt(height)) return { error: "impossible" }
  const projection = b.mul(radians.cos())
  const offset = a.pow(2).minus(height.pow(2)).sqrt()
  const results = [complete(projection.add(offset))]
  if (a.lt(b) && offset.gt(0)) results.push(complete(projection.minus(offset)))
  return { results }
}
