import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const shapes = ["rectangle", "round", "ellipse", "stadium"] as const
export type Shape = (typeof shapes)[number]
export const lengths = { m: 1, ft: 0.3048, cm: 0.01, in: 0.0254 }
const us = 3.785411784,
  imperial = 4.54609
export const litersPerHour = {
  "L/min": 60,
  "m³/h": 1000,
  "US gal/min": new Decimal(us).mul(60),
  "imp gal/min": new Decimal(imperial).mul(60),
}
export const blank = {
  length: "",
  width: "",
  diameter: "",
  depth: "",
  deep: "",
  flow: "",
}
export type Field = keyof typeof blank
type Input = typeof blank & {
  shape: Shape
  unit: keyof typeof lengths
  rate: keyof typeof litersPerHour
}
export const example: Input = {
  shape: "rectangle",
  unit: "m",
  rate: "L/min",
  length: "8",
  width: "4",
  diameter: "5",
  depth: "1",
  deep: "2",
  flow: "20",
}
const pi = Decimal.acos(-1)
export function calculate(input: Input, lang: string) {
  const dimensions: Field[] =
    input.shape === "round" ? ["diameter"] : ["length", "width"]
  const errors: Partial<
    Record<Field, "invalid" | "shallow" | "order" | "short" | "zero">
  > = {}
  const v: Partial<Record<Field, Decimal>> = {}
  for (const k of [...dimensions, "depth", "deep", "flow"] as const) {
    const raw = input[k].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 20 && !/[Ee]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const n = parsed?.kind === "valid" ? new Decimal(parsed.value) : null
    if (n && (k === "depth" ? n.gte(0) : n.gt(0))) v[k] = n.abs()
    else errors[k] = k === "depth" ? "shallow" : "invalid"
  }
  const { length, width, diameter, depth, deep, flow } = v
  if (input.shape === "stadium" && width && length?.lt(width))
    errors.length = "short"
  if (depth && deep?.lt(depth)) errors.deep = "order"
  if (depth?.isZero() && !input.deep.trim()) errors.depth = "zero"
  if (
    !depth ||
    dimensions.some((k) => !v[k]) ||
    Object.keys(errors).some((k) => k !== "flow")
  )
    return { errors, dimensions }
  const average = deep ? depth.plus(deep).div(2) : depth
  let area: Decimal
  switch (input.shape) {
    case "round":
      area = diameter!.pow(2).mul(pi).div(4)
      break
    case "ellipse":
      area = length!.mul(width!).mul(pi).div(4)
      break
    case "stadium":
      area = length!
        .minus(width!)
        .mul(width!)
        .plus(width!.pow(2).mul(pi).div(4))
      break
    case "rectangle":
      area = length!.mul(width!)
      break
  }
  const cubic = area.mul(average).mul(new Decimal(lengths[input.unit]).pow(3))
  const liters = cubic.mul(1000)
  function format(n: Decimal, unit?: "hour" | "minute") {
    return n.toNumber().toLocaleString(lang, {
      maximumSignificantDigits: unit ? 4 : 6,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
      ...(unit ? { style: "unit", unit } : {}),
    })
  }
  const hours = flow && liters.div(flow.mul(litersPerHour[input.rate]))
  const time =
    hours &&
    (hours.lt(1) ? format(hours.mul(60), "minute") : format(hours, "hour"))
  return {
    errors,
    dimensions,
    result: {
      liters: format(liters) + " L",
      cubic: format(cubic) + " m³",
      us: format(liters.div(us)),
      imperial: format(liters.div(imperial)),
      average: format(average) + " " + input.unit,
      area: format(area) + " " + input.unit + "²",
      time,
    },
  }
}
