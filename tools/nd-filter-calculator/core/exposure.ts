/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const scales = ["stops", "factor", "density"] as const
export type Scale = (typeof scales)[number]
type Filter = { id: number; scale: Scale; value: string }
export const example = {
  base: "1/125",
  filters: [{ id: 1, scale: "stops", value: "10" }] as Filter[],
}
export const blank = {
  base: "",
  filters: [{ id: 1, scale: "stops", value: "" }] as Filter[],
}
const D = Decimal.clone({ precision: 48 })
const two = new D(2)
const ten = new D(10)
type Issue = "timeError" | `${Scale}Error`
export function calculate(input: typeof example, lang: string) {
  const errors: Record<string, Issue> = {}
  const group = new Intl.NumberFormat(lang)
    .formatToParts(10000)
    .find((p) => p.type === "group")?.value
  function read(text: string, allowGrouping = false) {
    const raw =
      allowGrouping && group && !group.trim()
        ? text.trim().replace(/[ \u00a0\u202f]/g, group)
        : text.trim()
    if (raw.length > 20 || /[Ee]/.test(raw)) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping })
    return parsed.kind === "valid" ? new D(parsed.value) : undefined
  }
  const parts = input.base.trim().split(/[/／⁄∕]/u, 3)
  const numerator = read(parts[0]!)
  const denominator = parts.length === 1 ? new D(1) : read(parts[1]!)
  const validTime = parts.length <= 2 && numerator?.gt(0) && denominator?.gt(0)
  if (!validTime && input.base.trim()) errors.base = "timeError"
  let factor = new D(1)
  for (const { id, scale, value } of input.filters) {
    if (!value.trim()) continue
    const n = read(value, scale === "factor")
    const [min, max] = (
      { stops: [0, 30], density: [0, 9], factor: [1, 1e9] } as const
    )[scale]
    if (!n || n.lt(min) || n.gt(max)) {
      errors[id] = `${scale}Error`
      continue
    }
    factor = factor.mul(
      scale === "stops" ? two.pow(n) : scale === "density" ? ten.pow(n) : n
    )
  }
  if (
    !validTime ||
    Object.keys(errors).length ||
    input.filters.some((f) => !f.value.trim())
  )
    return { errors }
  const seconds = numerator!.mul(factor).div(denominator!)
  function format(n: Decimal, options: Intl.NumberFormatOptions = {}) {
    return new Intl.NumberFormat(lang, {
      maximumSignificantDigits: 9,
      ...options,
    }).format(n.toFixed() as `${number}`)
  }
  const time = (v: Decimal, unit: "hour" | "minute" | "second") =>
    format(v, { style: "unit", unit, maximumSignificantDigits: 15 })
  const rounded = seconds.toDecimalPlaces(3)
  const duration = rounded.gte(60)
    ? [
        time(rounded.divToInt(3600), "hour"),
        time(rounded.divToInt(60).mod(60), "minute"),
        time(rounded.mod(60), "second"),
      ]
        .slice(rounded.gte(3600) ? 0 : 1)
        .join(" ")
    : time(seconds.toSignificantDigits(9), "second")
  return {
    errors,
    result: {
      duration,
      seconds: rounded.gte(60) ? format(seconds) : undefined,
      total: format(factor.log(2), { maximumSignificantDigits: 7 }),
      multiplier: format(factor) + "×",
      transmission: format(new D(1).div(factor), {
        style: "percent",
        maximumSignificantDigits: 6,
      }),
      bulb: seconds.gt(30),
    },
  }
}
