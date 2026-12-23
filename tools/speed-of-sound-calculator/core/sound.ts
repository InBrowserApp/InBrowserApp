import { parseDecimalText } from "@workspace/localized-number"
export const units = {
  temperature: ["°C", "°F"],
  distance: ["m", "ft"],
  delay: ["ms"],
} as const
export type Temperature = "°C" | "°F"
export type Length = "m" | "ft"
export type Field = keyof typeof units
export type Reading<U> = { text: string; unit: U }

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/^−/, "-")
  if (!text) return null
  if (text.length > 20 || /e/i.test(text)) return NaN
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(text, lang, options)
  if (parsed.kind === "valid") return Number(parsed.value)
  if (parseDecimalText(text, lang).kind === "valid") return NaN
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? Number(decimal.value) : NaN
}

export function calculate(
  air: Reading<Temperature>,
  path: Reading<Length | "ms">,
  tempUnit: Temperature,
  distanceUnit: Length,
  lang: string
) {
  const t = read(air.text, lang)
  const value = read(path.text, lang)
  const f = air.unit === "°F"
  const invalidTemp =
    t !== null && !(t >= (f ? -58 : -50) && t <= (f ? 212 : 100))
  const invalidPath = value !== null && !(value >= 0)
  const celsius = t === null || invalidTemp ? null : f ? ((t - 32) * 5) / 9 : t
  const speed =
    celsius === null ? null : Math.sqrt(1.4 * 287.05 * (celsius + 273.15))
  function display(n: number | null) {
    return n === null
      ? ""
      : n.toLocaleString(lang, {
          useGrouping: false,
          maximumSignificantDigits: 8,
        })
  }
  const temperature =
    air.unit === tempUnit || t === null || !Number.isFinite(t)
      ? air.text
      : display(f ? ((t - 32) * 5) / 9 : (t * 9) / 5 + 32)
  const fromDelay = path.unit === "ms"
  const meters =
    value === null || invalidPath
      ? null
      : fromDelay
        ? speed === null
          ? null
          : (value * speed) / 1000
        : value * (path.unit === "ft" ? 0.3048 : 1)
  const distance =
    path.unit === distanceUnit || (!fromDelay && invalidPath)
      ? path.text
      : display(
          meters === null ? null : meters / (distanceUnit === "ft" ? 0.3048 : 1)
        )
  const delay = fromDelay
    ? path.text
    : display(
        speed === null || meters === null ? null : (meters * 1000) / speed
      )
  const invalid = {
    temperature: invalidTemp,
    distance: !fromDelay && invalidPath,
    delay: fromDelay && invalidPath,
  }
  return { invalid, temperature, distance, delay, speed }
}
