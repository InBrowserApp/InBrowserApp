import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "°C" | "°F"

// NWS Rothfusz regression and humidity adjustments, all in Fahrenheit.
// https://www.wpc.ncep.noaa.gov/html/heatindex_equation.shtml
export function heatIndex(t: number, rh: number) {
  const simple = 0.5 * (t + 61 + (t - 68) * 1.2 + rh * 0.094)
  const average = (simple + t) / 2
  if (average < 80) return average
  let index =
    -42.379 +
    2.04901523 * t +
    10.14333127 * rh -
    0.22475541 * t * rh -
    0.00683783 * t * t -
    0.05481717 * rh * rh +
    0.00122874 * t * t * rh +
    0.00085282 * t * rh * rh -
    0.00000199 * t * t * rh * rh
  if (rh < 13 && t >= 80 && t <= 112) {
    index -= ((13 - rh) / 4) * Math.sqrt((17 - Math.abs(t - 95)) / 17)
  } else if (rh > 85 && t >= 80 && t <= 87) {
    index += (((rh - 85) / 10) * (87 - t)) / 5
  }
  return index
}
export function read(text: string, lang: string) {
  const raw = text
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  if (!raw) return null
  if (raw.length > 20 || /e/i.test(raw)) return NaN
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind === "valid") return Number(parsed.value)
  if (/^\d{1,3}\.\d{3}$/.test(raw)) return NaN
  const plain = parseDecimalText(raw, "en", { allowGrouping: false })
  return plain.kind === "valid" ? Number(plain.value) : NaN
}
export function calculate(
  air: string,
  humidity: string,
  unit: Unit,
  lang: string,
  display: Unit = unit
) {
  const t = read(air, lang)
  const rh = read(humidity, lang)
  const invalid = {
    air:
      t !== null &&
      !(unit === "°C" ? t >= 26 && t <= 44 : t >= 78.8 && t <= 111.2),
    humidity: rh !== null && !(rh >= 0 && rh <= 100),
  }
  if (t === null || invalid.air) return { invalid, air }
  const f = unit === "°C" ? t * 1.8 + 32 : t
  const shown =
    unit === display
      ? air
      : (display === "°F" ? f : (f - 32) / 1.8).toLocaleString(lang, {
          useGrouping: false,
          maximumFractionDigits: 6,
        })
  if (rh === null || invalid.humidity) return { invalid, air: shown }
  const index = heatIndex(f, rh)
  // Apply the warning at the same precision as the displayed Fahrenheit value.
  if (Math.round(index * 10) >= 1300)
    return { invalid, air: shown, extreme: true }
  const c = (index - 32) / 1.8
  const diff = display === "°C" ? (index - f) / 1.8 : index - f
  return { invalid, air: shown, result: { "°C": c, "°F": index, diff } }
}
