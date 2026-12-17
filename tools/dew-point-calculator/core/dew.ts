import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["air", "humidity", "surface"] as const
export type Readings = Record<(typeof fields)[number], string>
export type Unit = "°C" | "°F"

function read(text: string, lang: string) {
  const raw = text.trim().replace(/^−/, "-")
  if (!raw) return null
  if (raw.length > 20 || /e/i.test(raw)) return NaN
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(raw, lang, options)
  if (parsed.kind === "valid") return Number(parsed.value)
  // A single dot followed by three digits can be a local thousands separator.
  if (/^[+-]?[1-9]\d{0,2}\.\d{3}$/.test(raw)) return NaN
  const decimal = parseDecimalText(raw, "en", options)
  return decimal.kind === "valid" ? Number(decimal.value) : NaN
}
export function calculate(values: Readings, unit: Unit, lang: string) {
  const fahrenheit = unit === "°F"
  const toC = (n: number) => (fahrenheit ? ((n - 32) * 5) / 9 : n)
  const air = read(values.air, lang),
    rh = read(values.humidity, lang),
    surface = read(values.surface, lang)
  function invalidTemp(n: number | null) {
    return n !== null && !(n >= -40 && n <= (fahrenheit ? 140 : 60))
  }
  const invalid = {
    air: invalidTemp(air),
    humidity: rh !== null && !(rh > 0 && rh <= 100),
    surface: invalidTemp(surface),
  }
  function convert(n: number | null) {
    if (n === null) return ""
    return (fahrenheit ? toC(n) : (n * 9) / 5 + 32).toLocaleString(lang, {
      maximumFractionDigits: 8,
      useGrouping: false,
    })
  }
  const converted = {
    air: Number.isNaN(air) ? values.air : convert(air),
    humidity: values.humidity,
    surface: Number.isNaN(surface) ? values.surface : convert(surface),
  }
  if (air === null || rh === null || invalid.air || invalid.humidity)
    return { invalid, converted }
  const t = toC(air)
  const gamma = Math.log(rh / 100) + (17.625 * t) / (243.04 + t)
  const dew = rh === 100 ? t : (243.04 * gamma) / (17.625 - gamma)
  if (dew < -40) return { invalid, converted, outOfRange: true }
  const result = rh === 100 ? air : fahrenheit ? (dew * 9) / 5 + 32 : dew
  const spread = air - result
  const surfaceC = surface === null || invalid.surface ? null : toC(surface)
  const comparison =
    surfaceC === null ? null : surfaceC > dew ? "above" : "below"
  const freezing = dew < 0 || (surfaceC !== null && surfaceC < 0)
  return { invalid, converted, result, spread, comparison, freezing } as const
}
