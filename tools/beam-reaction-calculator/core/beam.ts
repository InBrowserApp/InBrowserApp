import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 48 })
export type Point = { force: string; distance: string }
export type Beam = { span: string; uniform: string; points: Point[] }
export const example: Beam = {
  span: "6",
  uniform: "2",
  points: [{ force: "12", distance: "2" }],
}

function read(text: string, lang: string) {
  if (text.length > 48) return null
  const parsed = parseDecimalText(
    text.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    {
      allowGrouping: false,
    }
  )
  return parsed.kind === "valid" ? new D(parsed.value) : null
}
export function calculate({ span, uniform, points }: Beam, lang: string) {
  if (
    !span.trim() &&
    !uniform.trim() &&
    points.every((p) => !p.force.trim() && !p.distance.trim())
  )
    return { kind: "empty" } as const
  const length = read(span, lang)
  if (!length || length.lte(0))
    return { kind: "badSpan", field: "span" } as const
  const w = read(uniform.trim() || "0", lang)
  if (!w || w.lt(0)) return { kind: "badUniform", field: "uniform" } as const
  let total = w.times(length)
  // Take moments about both ends independently to preserve small reactions.
  let aboutA = total.times(length).div(2),
    aboutB = aboutA
  const loads = new Map<number, Decimal>()
  for (const [index, p] of points.entries()) {
    if (!p.force.trim() && !p.distance.trim()) continue
    const force = read(p.force, lang)
    if (!force || force.lte(0))
      return { kind: "badForce", field: "force" + index } as const
    const x = read(p.distance, lang)
    if (!x || x.lt(0) || x.gt(length))
      return { kind: "badDistance", field: "distance" + index } as const
    total = total.plus(force)
    aboutA = aboutA.plus(force.times(x))
    aboutB = aboutB.plus(force.times(length.minus(x)))
    const position = x.div(length).toNumber()
    loads.set(position, force.plus(loads.get(position) ?? 0))
  }
  if (total.isZero()) return { kind: "empty" } as const
  return {
    kind: "valid",
    loads,
    distributed: w.gt(0),
    total,
    aboutA,
    aboutB,
    left: aboutB.div(length),
    right: aboutA.div(length),
  } as const
}
export type Result = Extract<ReturnType<typeof calculate>, { kind: "valid" }>
export function format(n: Decimal, lang: string) {
  const rounded = n.toSignificantDigits(10)
  if (rounded.e < -6 || rounded.e > 14) return rounded.toExponential()
  return rounded
    .toNumber()
    .toLocaleString(lang, { maximumSignificantDigits: 10, useGrouping: false })
}
