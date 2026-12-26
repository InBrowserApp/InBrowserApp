import { parseNumber } from "@workspace/localized-number"
export const fields = ["air", "humidity", "leaf"] as const
export type Readings = Record<(typeof fields)[number], string>
export type Unit = "°C" | "°F"

function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[.,]/, lang === "ar" ? "٫" : ".")
  if (!text) return null
  if (!/^(?:\p{Nd}{1,3}(?:[.٫]\p{Nd}{0,10})?|[.٫]\p{Nd}{1,10})$/u.test(text))
    return NaN
  const parsed = parseNumber(
    text,
    lang === "th"
      ? "th-u-nu-thai"
      : lang === "ar" || lang === "hi"
        ? lang
        : "en"
  )
  return parsed.kind === "valid" ? parsed.value : NaN
}
function saturation(celsius: number) {
  return 0.6108 * Math.exp((17.27 * celsius) / (celsius + 237.3))
}

export function calculate(values: Readings, unit: Unit, lang: string) {
  const fahrenheit = unit === "°F"
  const air = read(values.air, lang)
  const humidity = read(values.humidity, lang)
  const leaf = read(values.leaf, lang)
  const celsius = (t: number) => (fahrenheit ? ((t - 32) * 5) / 9 : t)
  const invalidTemperature = (t: number | null) =>
    t !== null && !(celsius(t) >= 0 && celsius(t) <= 60)
  const invalid = {
    air: invalidTemperature(air),
    humidity: humidity !== null && !(humidity >= 0 && humidity <= 100),
    leaf: invalidTemperature(leaf),
  }
  function convert(t: number | null, raw: string) {
    if (t === null || !Number.isFinite(t)) return raw
    return (fahrenheit ? celsius(t) : (t * 9) / 5 + 32).toLocaleString(lang, {
      maximumFractionDigits: 8,
      useGrouping: false,
    })
  }
  const converted = {
    air: convert(air, values.air),
    humidity: values.humidity,
    leaf: convert(leaf, values.leaf),
  }
  if (air === null || humidity === null || invalid.air || invalid.humidity)
    return { invalid, converted }
  const pressure = saturation(celsius(air))
  const actual = pressure * (humidity / 100)
  const difference =
    leaf === null || invalid.leaf
      ? undefined
      : saturation(celsius(leaf)) - actual
  return {
    invalid,
    converted,
    result: { air: pressure - actual, actual, difference },
  }
}
