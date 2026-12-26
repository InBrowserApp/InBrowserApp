import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "°C" | "°F"
export const fields = ["air", "humidity", "pressure"] as const
type Readings = Record<(typeof fields)[number], string>

export function example(lang: string) {
  return {
    air: "30",
    humidity: "50",
    pressure: (1013.25).toLocaleString(lang, { useGrouping: false }),
  }
}

// ASHRAE Handbook—Fundamentals (2017), ch. 1, eqs. 5 and 6.
// Saturation pressure in Pa over ice or water, switching at the triple point.
function saturation(c: number) {
  const k = c + 273.15
  return Math.exp(
    c <= 0.01
      ? -5674.5359 / k +
          6.3925247 -
          0.009677843 * k +
          6.2215701e-7 * k ** 2 +
          2.0747825e-9 * k ** 3 -
          9.484024e-13 * k ** 4 +
          4.1635019 * Math.log(k)
      : -5800.2206 / k +
          1.3914993 -
          0.048640239 * k +
          4.1764768e-5 * k ** 2 -
          1.4452093e-8 * k ** 3 +
          6.5459673 * Math.log(k)
  )
}

function enthalpy(c: number, w: number) {
  return 1.006 * c + w * (2501 + 1.86 * c)
}

function solve(low: number, high: number, above: (t: number) => boolean) {
  while (high - low > 1e-7) {
    const mid = (low + high) / 2
    if (above(mid)) high = mid
    else low = mid
  }
  return (low + high) / 2
}

export function properties(dry: number, humidity: number, hPa: number) {
  const ratio = (e: number) => (0.621945 * e) / (100 * hPa - e)
  const vapor = saturation(dry) * (humidity / 100)
  const w = ratio(vapor)
  const h = enthalpy(dry, w)
  // The ice and liquid balances can both have roots near freezing.
  // Prefer a liquid surface when its solution is nonnegative.
  const ice = dry < 0 || h < enthalpy(0, ratio(saturation(0)))
  const wet =
    humidity === 100
      ? dry
      : solve(ice ? -100 : 0, ice ? Math.min(0, dry) : dry, (t) => {
          const ws = ratio(saturation(t))
          const water = ice ? 2.1 * t - 329 : 4.186 * t
          return enthalpy(t, ws) > h + (ws - w) * water
        })
  return { wet, difference: dry - wet, ratio: 1000 * w, enthalpy: h }
}

export function calculate(input: Readings, unit: Unit, lang: string) {
  const errors = new Set<keyof Readings>()
  function read(key: keyof Readings, min: number, max: number) {
    const raw = input[key].trim().replace(/^−/, "-")
    if (!raw) return NaN
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed.kind === "valid" && !/e/i.test(parsed.value)) {
      const n = Number(parsed.value)
      if (n >= min && n <= max) return n
    }
    errors.add(key)
    return NaN
  }
  const fahrenheit = unit === "°F"
  const air = read("air", -40, fahrenheit ? 140 : 60)
  const humidity = read("humidity", 1, 100)
  const pressure = read("pressure", 500, 1100)
  const dry = fahrenheit ? (air - 32) / 1.8 : air
  const converted = Number.isFinite(air)
    ? (fahrenheit ? dry : dry * 1.8 + 32).toLocaleString(lang, {
        maximumFractionDigits: 8,
        useGrouping: false,
      })
    : input.air
  const result = [dry, humidity, pressure].every(Number.isFinite)
    ? properties(dry, humidity, pressure)
    : null
  return { errors, converted, result }
}
