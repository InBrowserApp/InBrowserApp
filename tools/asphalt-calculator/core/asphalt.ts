/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 96 })
const lengths = { m: 1, ft: 0.3048, yd: 0.9144 }
const areas = { "m²": 1, "ft²": 0.09290304, "yd²": 0.83612736 }
const pound = 0.45359237
const cubicFoot = 0.028316846592
const weights = { t: 1000, ton: 907.18474, kg: 1, lb: pound }
const thickness = { mm: 0.001, cm: 0.01, in: 0.0254, m: 1, ft: 0.3048 }

export const modes = ["dimensions", "area", "mass"] as const
export const units = {
  length: lengths,
  width: lengths,
  area: areas,
  mass: weights,
  strip: lengths,
  depth: thickness,
  density: { "kg/m³": 1, "lb/ft³": pound },
  price: weights,
}
export type Field = keyof typeof units
export type Input = Record<Field, string> & {
  mode: (typeof modes)[number]
  units: { [K in Field]: keyof (typeof units)[K] }
}

export const example: Input = {
  mode: "dimensions",
  length: "20",
  width: "5",
  area: "",
  mass: "",
  strip: "",
  depth: "50",
  density: "2400",
  price: "",
  units: {
    length: "m",
    width: "m",
    area: "m²",
    mass: "t",
    strip: "m",
    depth: "mm",
    density: "kg/m³",
    price: "t",
  },
}

export function calculate(input: Input, lang: string) {
  const invalid = new Set<Field>()
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 12 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    if (parsed?.kind === "valid") {
      const value = new D(parsed.value)
      if (value.gt(0)) return value
    }
    invalid.add(key)
    return undefined
  }

  const u = input.units
  const depth = read("depth")?.times(thickness[u.depth])
  const density = read("density")?.times(units.density[u.density])
  const price = read("price")
  const strip =
    input.mode === "mass" ? read("strip")?.times(lengths[u.strip]) : undefined
  let area, mass
  if (input.mode === "dimensions") {
    const l = read("length")?.times(lengths[u.length])
    const w = read("width")?.times(lengths[u.width])
    if (l && w) area = l.times(w)
  } else if (input.mode === "area") {
    area = read("area")?.times(areas[u.area])
  } else {
    mass = read("mass")?.times(weights[u.mass])
  }
  if (!depth || !density || (!area && !mass)) return { invalid, result: null }

  // Keep the density divisor until after the price multiplication so an
  // exact half cent in US units can't round down during conversion.
  const divisor = u.density === "lb/ft³" ? cubicFoot : 1
  const rate = depth.times(density)
  const kg = area ? area.times(rate) : mass!
  const scale = new D(area ? divisor : 1)
  const surface = area ?? kg.times(divisor).div(rate)
  const volume = surface.times(depth)
  const distance = strip && surface.div(strip)
  const result = {
    tonnes: kg.div(scale.times(weights.t)),
    tons: kg.div(scale.times(weights.ton)),
    area: surface,
    squareFeet: surface.div(areas["ft²"]),
    volume,
    cubicYards: volume.div("0.764554857984"),
    rate: rate.div(divisor),
    poundsPerYard: rate.times(areas["yd²"]).div(new D(divisor).times(pound)),
    distance,
    feet: distance && distance.div(lengths.ft),
    cost: price && kg.times(price).div(scale.times(weights[u.price])),
  }
  return { invalid, result }
}

export function formatter(lang: string) {
  const quantity = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  const price = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return (n: Decimal, money = false) =>
    (money ? price : n.lt("0.01") ? small : quantity).format(
      n.toFixed() as `${number}`
    )
}
