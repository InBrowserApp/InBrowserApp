import { parseNumber } from "@workspace/localized-number"
export const fields = ["air", "humidity", "leaf"] as const
type Temperature = { text: string; unit: Unit }
export type Readings = { air: Temperature; humidity: string; leaf: Temperature }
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

export function calculate(input: Readings, unit: Unit, lang: string) {
  function temperature({ text, unit: source }: Temperature) {
    const n = read(text, lang)
    if (n === null) return { text, celsius: null, invalid: false }
    const celsius = source === "°C" ? n : ((n - 32) * 5) / 9
    const display = unit === "°C" ? celsius : (celsius * 9) / 5 + 32
    return {
      text:
        source === unit || !Number.isFinite(n)
          ? text
          : display.toLocaleString(lang, {
              maximumFractionDigits: 4,
              useGrouping: false,
            }),
      celsius,
      invalid: !(celsius >= 0 && celsius <= 60),
    }
  }
  const air = temperature(input.air)
  const leaf = temperature(input.leaf)
  const humidity = read(input.humidity, lang)
  const values = { air: air.text, leaf: leaf.text, humidity: input.humidity }
  const invalid = {
    air: air.invalid,
    leaf: leaf.invalid,
    humidity: humidity !== null && !(humidity >= 0 && humidity <= 100),
  }
  if (
    air.celsius === null ||
    humidity === null ||
    invalid.air ||
    invalid.humidity
  )
    return { invalid, values }
  const pressure = saturation(air.celsius)
  const actual = pressure * (humidity / 100)
  const difference =
    leaf.celsius === null || invalid.leaf
      ? undefined
      : saturation(leaf.celsius) - actual
  return {
    invalid,
    values,
    result: { air: pressure - actual, actual, difference },
  }
}
