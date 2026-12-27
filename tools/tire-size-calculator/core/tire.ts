import { normalizeDigits } from "@workspace/ui/lib/file-size-input"
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  original: "205/55 R16",
  replacement: "225/45 R17",
  speed: "100",
  speedUnit: "km/h",
  unit: "mm",
}
const dimensions = [
  "width",
  "sidewall",
  "rim",
  "diameter",
  "circumference",
] as const
const D = Decimal.clone({ precision: 48 })
const pi = D.acos(-1)
export function tire(text: string) {
  const code = normalizeDigits(text).replace(/[०-९๐-๙]/g, (d) =>
    String("०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(d) % 10)
  )
  const match =
    /^(?:P|LT)?\s*([1-4]\d\d)\s*\/\s*([1-9]\d)\s*Z?R\s*([1-3]\d)C?(.*)$/i.exec(
      code
    )
  if (!match) return
  // Common service descriptions and XL markings do not affect nominal dimensions.
  const suffix = match[4]!.trim()
  if (
    suffix &&
    !/^(?:\d{2,3}(?:\/\d{2,3})?[A-Z]|\(\d{2,3}Y\))?(?:\s*XL)?$/i.test(suffix)
  )
    return
  const width = new D(match[1]!)
  const sidewall = width.times(match[2]!).div(100)
  const rim = new D(match[3]!).times(25.4)
  const diameter = rim.plus(sidewall.times(2))
  return { width, sidewall, rim, diameter, circumference: diameter.times(pi) }
}

export function calculate(input: typeof example, lang: string) {
  const original = tire(input.original)
  const replacement = tire(input.replacement)
  const raw = input.speed.trim()
  const parsed =
    raw.length <= 12 && !/[eE]/.test(raw)
      ? parseDecimalText(raw, lang, { allowGrouping: false })
      : null
  const speed = parsed?.kind === "valid" ? new D(parsed.value) : null
  const errors = {
    original: !!input.original.trim() && !original,
    replacement: !!input.replacement.trim() && !replacement,
    speed: !!raw && (!speed || speed.lt(0) || speed.gt(999)),
  }
  if (!original || !replacement) return { errors, result: null }
  const metric = input.unit === "mm"
  const km = input.speedUnit === "km/h"
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  function display(n: Decimal, signed = false) {
    const rounded = n.toDecimalPlaces(2)
    return (
      (signed && rounded.gt(0) ? "+" : "") +
      number.format(rounded.isZero() ? 0 : rounded.toNumber())
    )
  }
  const length = (n: Decimal, signed = false) =>
    display(metric ? n : n.div(25.4), signed) + " " + input.unit
  const difference = replacement.diameter.minus(original.diameter)
  const actual =
    speed && !errors.speed
      ? display(speed.times(replacement.diameter).div(original.diameter)) +
        " " +
        input.speedUnit
      : null
  const pair = [original, replacement]
  const rows = [
    ...dimensions.map((key) => ({
      key,
      values: pair.map((t) => length(t[key])),
    })),
    {
      key: km ? ("perKm" as const) : ("perMile" as const),
      values: pair.map((t) =>
        display(new D(km ? 1000000 : 1609344).div(t.circumference))
      ),
    },
  ]
  return {
    errors,
    result: {
      rows,
      change:
        length(difference, true) +
        " (" +
        display(difference.times(100).div(original.diameter), true) +
        "%)",
      clearance: length(difference.div(2), true),
      actual,
      wheels: pair.map((t) => ({
        diameter: t.diameter.toNumber(),
        rim: t.rim.toNumber(),
      })),
    },
  }
}
