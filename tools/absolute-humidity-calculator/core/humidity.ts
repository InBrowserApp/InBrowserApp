import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["air", "humidity", "volume", "target"] as const
const cubicFoot = 0.028316846592
export const options = { air: ["°C", "°F"], volume: ["m³", "ft³"] } as const
export const defaults = { air: "°C", volume: "m³" }
export const blank = { air: "", humidity: "", volume: "", target: "" }
export const example = { air: "20", humidity: "50", volume: "50", target: "30" }
export type Values = Record<keyof typeof defaults, string | number> & {
  humidity: string
  target: string
}

function read(value: string | number, lang: string) {
  if (typeof value === "number") return value
  const raw = value.trim()
  if (!raw) return null
  if (raw.length > 20 || /e/i.test(raw)) return NaN
  const parsed = parseDecimalText(
    raw
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
      .replaceAll("−", "-"),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid") return NaN
  // Leave a guard digit for temperature conversion near the range limits.
  const digits = parsed.value.replace(/\D/g, "").replace(/^0+|0+$/g, "")
  return digits.length <= 14 ? Number(parsed.value) : NaN
}
// Store converted readings in base units so switching units never compounds rounding.
function base(
  k: keyof typeof defaults,
  input: Values,
  units: typeof defaults,
  lang: string
) {
  const value = input[k]
  const n = read(value, lang)
  if (n === null || typeof value === "number" || units[k] === defaults[k])
    return n
  return k === "air" ? ((n - 32) * 5) / 9 : n * cubicFoot
}
export function display(
  k: keyof typeof defaults,
  input: Values,
  units: typeof defaults,
  lang: string
) {
  const n = input[k]
  if (typeof n === "string") return n
  const value =
    k === "air" && units.air === "°F"
      ? (n * 9) / 5 + 32
      : k === "volume" && units.volume === "ft³"
        ? n / cubicFoot
        : n
  return value.toLocaleString(lang, {
    maximumSignificantDigits: k === "air" ? 15 : 10,
    useGrouping: false,
  })
}
export function calculate(input: Values, units: typeof defaults, lang: string) {
  const air = base("air", input, units, lang)
  const volume = base("volume", input, units, lang)
  const humidity = read(input.humidity, lang)
  const target = read(input.target, lang)
  const errors = {
    air: air !== null && !(air >= -40 && air <= 60),
    volume: volume !== null && !(volume > 0),
    humidity: humidity !== null && !(humidity >= 0 && humidity <= 100),
    target: target !== null && !(target >= 0 && target <= 100),
  }
  const converted = { air, volume }
  if (air === null || humidity === null || Object.values(errors).some(Boolean))
    return { errors, converted }
  const es = 610.94 * Math.exp((17.625 * air) / (243.04 + air))
  const saturation = (1000 * es) / (461.5 * (air + 273.15))
  const density = (saturation * humidity) / 100
  const pressure = (es * humidity) / 10000
  const delta =
    target === null ? null : (saturation * (target - humidity)) / 100
  return {
    errors,
    converted,
    result: {
      density,
      pressure,
      saturation,
      mass: volume === null ? null : density * volume,
      delta,
      change: volume === null || delta === null ? null : delta * volume,
    },
  }
}
