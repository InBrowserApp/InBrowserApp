import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
export type Method = "sensor" | "direct"
export type Values = Record<
  "focal" | "aperture" | "width" | "pixels" | "pitch",
  string
>
const D = Decimal.clone({ precision: 80 })
const seconds = [
  30, 25, 20, 15, 13, 10, 8, 6, 5, 4, 3.2, 2.5, 2, 1.6, 1.3, 1, 0.8, 0.6, 0.5,
  0.4,
]
const fractions = [
  3, 4, 5, 6, 8, 10, 13, 15, 20, 25, 30, 40, 50, 60, 80, 100, 125, 160, 200,
  250, 320, 400, 500, 640, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000,
  6400, 8000,
]
export function calculate(values: Values, method: Method, lang: string) {
  const errors: Partial<Record<keyof Values, "positive" | "whole">> = {}
  function read(key: keyof Values) {
    let raw = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    if (key === "aperture") raw = raw.replace(/^f\s*\/?\s*/i, "")
    const options = { allowGrouping: false }
    let parsed =
      raw.length <= 20 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            options
          )
        : null
    if (parsed?.kind === "invalid" && /^\d*\.\d{1,2}$/.test(raw))
      parsed = parseDecimalText(raw, "en", options)
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (n.gt(0) && (key !== "pixels" || n.isInteger())) return n
    }
    errors[key] = key === "pixels" ? "whole" : "positive"
    return undefined
  }
  const focal = read("focal"),
    aperture = read("aperture")
  const width = method === "sensor" ? read("width") : read("pitch")
  const pixels = method === "sensor" ? read("pixels") : new D(1)
  if (!width || !pixels || !focal || !aperture) return { errors }
  // Keep the sensor-derived pitch as a fraction until after choosing the camera setting.
  const microns = method === "sensor" ? width.times(1000) : width
  const numerator = aperture.times(35).times(pixels).plus(microns.times(30))
  const denominator = focal.times(pixels)
  const settingSeconds = seconds.find((s) =>
    denominator.times(s).lte(numerator)
  )
  const reciprocal = settingSeconds
    ? undefined
    : fractions.find((n) => numerator.times(n).gte(denominator))
  return {
    errors,
    result: {
      pitch: microns.div(pixels),
      time: numerator.div(denominator),
      settingSeconds,
      reciprocal,
    },
  }
}
