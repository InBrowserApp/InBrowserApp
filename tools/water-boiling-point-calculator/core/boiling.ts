import { parseDecimalText } from "@workspace/localized-number"
export const units = {
  altitude: ["m", "ft"],
  pressure: ["kPa", "hPa", "inHg", "mmHg"],
} as const
export type Mode = keyof typeof units
export type Unit = (typeof units)[Mode][number]
export const scale = {
  m: 1,
  ft: 0.3048,
  kPa: 1,
  hPa: 0.1,
  inHg: 3.386389,
  mmHg: 0.133322387415,
}

// IAPWS SR1-86(1992), eq. 1. Saturation pressure in kPa for temperature in K.
function saturation(k: number) {
  const t = 1 - k / 647.096
  const sum =
    -7.85951783 * t +
    1.84408259 * t ** 1.5 -
    11.7866497 * t ** 3 +
    22.6807411 * t ** 3.5 -
    15.9618719 * t ** 4 +
    1.80122502 * t ** 7.5
  return 22064 * Math.exp((647.096 / k) * sum)
}
function boilingPoint(kPa: number) {
  // The saturation curve increases throughout the supported pressure range.
  let lo = 273.16,
    hi = 383.15
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (saturation(mid) < kPa) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2 - 273.15
}
const seaLevel = boilingPoint(101.325)
export function calculate(value: string, unit: Unit, lang: string) {
  const height = unit === "m" || unit === "ft"
  const factor = scale[unit]
  const min = height ? -500 : 10,
    max = height ? 10000 : 120
  const raw = value
    .trim()
    .replace(/^−/, "-")
    .replace(/[０-９．，－]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  const parsed =
    raw.length <= 32 && !/e/i.test(raw) ? parseDecimalText(raw, lang) : null
  const n = parsed?.kind === "valid" ? Number(parsed.value) * factor : NaN
  // Keep the displayed range endpoints valid after a unit conversion.
  if (!(n >= min - 0.000002 && n <= max + 0.000002))
    return { range: raw ? [min / factor, max / factor] : null }
  const base = Math.max(min, Math.min(max, n))
  const pressure = height
    ? 101.325 * (1 - (0.0065 * base) / 288.15) ** 5.25588
    : base
  const celsius = boilingPoint(pressure)
  return {
    result: {
      base,
      pressure,
      celsius,
      fahrenheit: celsius * 1.8 + 32,
      delta: celsius - seaLevel,
    },
  }
}
