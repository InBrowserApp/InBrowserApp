/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const shapes = {
  horizontal: ["diameter", "length", "depth"],
  vertical: ["diameter", "height", "depth"],
  box: ["length", "width", "height", "depth"],
} as const
export const lengths = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 }
export const volumes = { L: 1, "m³": 1000, us: 3.785411784, imperial: 4.54609 }
export type Shape = keyof typeof shapes
type Field = (typeof shapes)[Shape][number]
type Input = Record<Field, string> & {
  shape: Shape
  unit: keyof typeof lengths
  output: keyof typeof volumes
}
export const example: Input = {
  shape: "horizontal",
  unit: "cm",
  output: "L",
  diameter: "200",
  length: "300",
  height: "200",
  width: "100",
  depth: "50",
}
export const blank = {
  diameter: "",
  length: "",
  height: "",
  width: "",
  depth: "",
}
// Leave guard digits for cancellation between the arc and triangle at very small depths.
const D = Decimal.clone({ precision: 112 })
const pi = D.acos(-1)

// Compute the smaller circular segment so a nearly full tank retains its headspace.
function segment(depth: Decimal, radius: Decimal) {
  const x = radius.minus(depth).div(radius)
  return x
    .acos()
    .minus(x.mul(new D(1).minus(x.pow(2)).sqrt()))
    .div(pi)
}
export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "depthError" | "over">> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of shapes[input.shape]) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= (key === "depth" ? 28 : 24) && !/[Ee]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (n && (key === "depth" ? n.gte(0) : n.gt(0))) values[key] = n.abs()
    else errors[key] = key === "depth" ? "depthError" : "invalid"
  }
  const { length, width, height, diameter, depth } = values
  const horizontal = input.shape === "horizontal"
  const max = horizontal ? diameter : height
  if (max && depth?.gt(max)) errors.depth = "over"
  const level = max && depth ? D.min(depth, max).div(max).toNumber() : 0
  if (
    !max ||
    !depth ||
    errors.depth ||
    shapes[input.shape].some((k) => !values[k])
  )
    return { errors, max, level }
  const capacity = (
    input.shape === "box"
      ? length!.times(width!).times(height!)
      : diameter!
          .div(2)
          .pow(2)
          .times(pi)
          .times(horizontal ? length! : height!)
  )
    .times(new D(lengths[input.unit]).pow(3))
    .times(1000)
    .div(volumes[input.output])
  const gap = max.minus(depth)
  const small = D.min(depth, gap)
  const part = horizontal ? segment(small, max.div(2)) : small.div(max)
  const rest = new D(1).minus(part)
  const [filled, free] = depth.lte(gap) ? [part, rest] : [rest, part]
  const digits = new Intl.NumberFormat(lang, { maximumSignificantDigits: 9 })
  const number = (n: Decimal) => digits.format(n.toFixed() as `${number}`)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const percentage = (v: Decimal) => percent.format(v.toFixed() as `${number}`)
  return {
    errors,
    max,
    level,
    result: {
      liquid: number(capacity.mul(filled)),
      space: number(capacity.mul(free)),
      capacity: number(capacity),
      percent:
        filled.gt(0) && filled.lt("0.0001")
          ? "< " + percentage(new D("0.0001"))
          : free.gt(0) && free.lt("0.0001")
            ? "> " + percentage(new D("0.9999"))
            : percentage(filled),
    },
  }
}
export function sliderDepth(max: Decimal, percent: number, lang: string) {
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 28,
  }).format(max.mul(percent).div(100).toFixed() as `${number}`)
}
