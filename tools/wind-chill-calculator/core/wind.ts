import { parseDecimalText } from "@workspace/localized-number"
export const speeds = { "km/h": 1, mph: 1.609344, "m/s": 3.6, kn: 1.852 }
export type Speed = keyof typeof speeds
export type Temperature = "°C" | "°F"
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

export function calculate(
  air: string,
  speed: string,
  unit: Temperature,
  windUnit: Speed,
  lang: string
) {
  const t = read(air, lang)
  const v = read(speed, lang)
  const fahrenheit = unit === "°F"
  const kmh = v === null ? null : v * speeds[windUnit]
  const invalid = {
    air: t !== null && !(t >= -40 && t <= (fahrenheit ? 50 : 10)),
    speed: kmh !== null && !(kmh >= 5 && kmh <= 100),
  }
  function format(n: number) {
    return n.toLocaleString(lang, {
      maximumFractionDigits: 6,
      useGrouping: false,
    })
  }
  function convertSpeed(next: Speed) {
    if (v === null || !Number.isFinite(v)) return speed
    const value = (v * speeds[windUnit]) / speeds[next]
    // Round toward the valid interval at its endpoints.
    if (!invalid.speed) {
      const min = Math.ceil(5e6 / speeds[next]) / 1e6
      const max = Math.floor(100e6 / speeds[next]) / 1e6
      return format(Math.max(min, Math.min(max, value)))
    }
    return format(value)
  }
  const converted =
    t === null || !Number.isFinite(t)
      ? air
      : format(fahrenheit ? ((t - 32) * 5) / 9 : (t * 9) / 5 + 32)
  if (t === null || kmh === null || invalid.air || invalid.speed)
    return { invalid, converted, convertSpeed }

  // NWS wind chill equation uses degrees Fahrenheit and miles per hour.
  const f = fahrenheit ? t : (t * 9) / 5 + 32
  const wind = (kmh / speeds.mph) ** 0.16
  const chill = 35.74 + 0.6215 * f - 35.75 * wind + 0.4275 * f * wind
  const result = fahrenheit ? chill : ((chill - 32) * 5) / 9
  return { invalid, converted, convertSpeed, result, spread: t - result }
}
