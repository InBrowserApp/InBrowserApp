import {
  lengths,
  pi,
  readDimensions,
  type Dimensions,
  type Round,
  type Shape,
} from "@workspace/solid-dimensions"
import type { Decimal } from "decimal.js"

export const formulas = {
  box: "2(lw + lh + wh)",
  cube: "6a²",
  cylinder: "2πr(r + h)",
  sphere: "4πr²",
  cone: "πr(r + s)",
  pyramid: "a² + 2as",
}
type Areas = {
  total: Decimal
  lateral?: Decimal
  base?: Decimal
  open?: Decimal
  slant?: Decimal
}

function prism(base: Decimal, lateral: Decimal) {
  const open = base.plus(lateral)
  return { total: open.plus(base), lateral, base, open }
}

export function calculate(
  shape: Shape,
  round: Round,
  input: Dimensions,
  lang: string
) {
  const { fields, errors, values } = readDimensions(shape, round, input, lang)
  if (!values) return { fields, errors }
  const { length: l, width: w, height: h, side: a, radius, diameter } = values
  function areas(): Areas {
    switch (shape) {
      case "box":
        return prism(l!.times(w!), l!.plus(w!).times(h!).times(2))
      case "cube":
        return prism(a!.pow(2), a!.pow(2).times(4))
      case "pyramid": {
        const slant = h!.pow(2).plus(a!.div(2).pow(2)).sqrt()
        const lateral = a!.times(slant).times(2)
        const base = a!.pow(2)
        return { total: base.plus(lateral), lateral, base, slant }
      }
      default: {
        const r = radius ?? diameter!.div(2)
        const base = pi.times(r.pow(2))
        if (shape === "sphere") return { total: base.times(4) }
        if (shape === "cylinder")
          return prism(base, pi.times(2).times(r).times(h!))
        const slant = h!.pow(2).plus(r.pow(2)).sqrt()
        const lateral = pi.times(r).times(slant)
        return { total: base.plus(lateral), lateral, base, slant }
      }
    }
  }
  return { fields, errors, areas: areas() }
}

export function measurements(
  areas: Areas,
  unit: keyof typeof lengths,
  lang: string
) {
  const rows = ["total", "lateral", "base", "open", "slant"] as const
  return rows.flatMap((key) => {
    const value = areas[key]
    if (!value) return []
    const linear = key === "slant"
    const n = value.div(lengths[unit])
    const rounded = (linear ? n : n.div(lengths[unit])).toSignificantDigits(12)
    const number = rounded.toNumber().toLocaleString(lang, {
      maximumSignificantDigits: 12,
      notation: rounded.e < -6 || rounded.e >= 15 ? "scientific" : "standard",
    })
    return [{ key, text: number + " " + unit + (linear ? "" : "²") }]
  })
}
