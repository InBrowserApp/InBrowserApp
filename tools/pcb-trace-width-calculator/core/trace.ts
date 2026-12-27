import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Target = "width" | "current"
export const example = {
  current: "2",
  width: "1",
  rise: "10",
  custom: "",
  copper: "35",
  widthUnit: "mm",
  currentUnit: "A",
}
export type Inputs = typeof example
const D = Decimal.clone({ precision: 32 })

export function format(value: Decimal, lang: string) {
  const rounded = value.toSignificantDigits(5)
  return rounded.e < -5 || rounded.e >= 8
    ? rounded.toExponential()
    : rounded.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 5,
      })
}
function read(value: string, lang: string) {
  const text = value.trim()
  if (!text) return
  if (text.length > 48) return null
  const n = parseDecimalText(
    text.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (n.kind !== "valid") return null
  const parsed = new D(n.value)
  return parsed.gt(0) ? parsed : null
}

export function calculate(target: Target, input: Inputs, lang: string) {
  const forWidth = target === "width"
  const source = forWidth ? "current" : "width"
  const known = read(input[source], lang)
  const rise = read(input.rise, lang)
  const copper =
    input.copper === "custom" ? read(input.custom, lang) : new D(input.copper)
  const invalid =
    known === null
      ? source
      : copper === null
        ? "custom"
        : rise === null
          ? "rise"
          : null
  if (!known || !rise || !copper) return { invalid }
  const normalized = forWidth
    ? known.div(input.currentUnit === "mA" ? 1000 : 1)
    : known.div(input.widthUnit === "mm" ? "0.0254" : 1)
  const thickness = copper.div("25.4")
  const thermal = rise.pow("0.44")
  const outside =
    rise.lt(10) || rise.gt(100) || copper.lt("17.5") || copper.gt(105)

  function layer(key: "outer" | "inner", k: string, max: number) {
    const coefficient = thermal.times(k)
    const mil = forWidth
      ? normalized.div(coefficient).pow(new D(1).div("0.725")).div(thickness)
      : normalized
    const current = forWidth
      ? normalized
      : coefficient.times(mil.times(thickness).pow("0.725"))
    return {
      key,
      mil,
      current,
      limited: outside || current.gt(max) || mil.gt(400),
    }
  }
  return {
    invalid,
    results: [layer("outer", "0.048", 35), layer("inner", "0.024", 17.5)],
  }
}
