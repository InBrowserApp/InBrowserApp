import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 60 })
const piOver4000 = D.acos(-1).div(4000)
export type Unit = "in" | "mm"
export type Shape = "dish" | "dome"
export type Position = "above" | "below"
const fields = [
  "bore",
  "stroke",
  "gasket",
  "thickness",
  "chamber",
  "crown",
  "deck",
] as const
export type Field = (typeof fields)[number]
export type Inputs = Record<Field, { text: string; unit: Unit }>
export const isVolume = (k: Field) => k === "chamber" || k === "crown"
export function initial(lang: string, example: boolean): Inputs {
  const value = (n: number) => ({
    text: example ? n.toLocaleString(lang) : "",
    unit: "mm" as const,
  })
  return {
    bore: value(86),
    stroke: value(86),
    gasket: value(87),
    thickness: value(1),
    chamber: value(45),
    crown: value(5),
    deck: value(0.2),
  }
}
export function calculate(
  inputs: Inputs,
  unit: Unit,
  shape: Shape,
  position: Position,
  lang: string
) {
  const display = {} as Record<Field, string>
  const errors: Partial<Record<Field, "positive" | "nonnegative">> = {}
  function read(k: Field) {
    const { text, unit: source } = inputs[k]
    display[k] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const zero = k === "deck" || isVolume(k)
    const parsed =
      raw.length <= 16 && !/e/i.test(raw)
        ? parseDecimalText(lang === "ar" ? raw.replace(".", "٫") : raw, lang, {
            allowGrouping: false,
          })
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) || (zero && n.isZero())) {
        if (isVolume(k)) return n.abs()
        const mm = source === "mm" ? n.abs() : n.abs().times(25.4)
        if (source !== unit)
          display[k] = (unit === "mm" ? mm : mm.div(25.4))
            .toNumber()
            .toLocaleString(lang, {
              useGrouping: false,
              maximumSignificantDigits: 6,
            })
        return mm
      }
    }
    errors[k] = zero ? "nonnegative" : "positive"
    return
  }
  const bore = read("bore"),
    stroke = read("stroke"),
    gasket = read("gasket"),
    thickness = read("thickness"),
    chamber = read("chamber"),
    piston = read("crown"),
    deck = read("deck")
  if (!bore || !stroke || !gasket || !thickness || !chamber || !piston || !deck)
    return { display, errors }
  const boreSquared = bore.pow(2)
  const swept = boreSquared.times(stroke).times(piOver4000)
  const gasketTerm = gasket.pow(2).times(thickness)
  const deckTerm = boreSquared.times(deck).times(position === "above" ? -1 : 1)
  const crown = shape === "dome" ? piston.neg() : piston
  // Equal gasket and protrusion terms must cancel before rounding with π.
  const clearance = chamber
    .plus(crown)
    .plus(gasketTerm.plus(deckTerm).times(piOver4000))
  if (clearance.lte(0)) return { display, errors, invalid: true }
  const ratio = swept.div(clearance).plus(1)
  return {
    display,
    errors,
    result: {
      ratio,
      swept,
      chamber,
      seal: gasketTerm.times(piOver4000),
      crown,
      offset: deckTerm.times(piOver4000),
      clearance,
    },
  }
}
