import { gravity } from "@workspace/brewing"
import { parseDecimalText } from "@workspace/localized-number"

export type Unit = "°C" | "°F"
type Temperature = { text: string; unit: Unit }
export type Readings = {
  gravity: string
  sample: Temperature
  calibration: Temperature
}

// Common brewing approximation, evaluated in Fahrenheit.
// https://github.com/fermentationist/hydrometer_correction/blob/main/src/lib.rs
function factor(f: number) {
  return (
    1.00130346 -
    0.000134722124 * f +
    0.00000204052596 * f ** 2 -
    0.00000000232820948 * f ** 3
  )
}

function temperature({ text, unit }: Temperature, display: Unit, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  const value =
    parsed.kind === "valid" && !/[eE]/.test(parsed.value)
      ? Number(parsed.value)
      : NaN
  const f = unit === "°C" ? value * 1.8 + 32 : value
  const valid = f >= 32 && f <= 104
  // Keep the original entry for calculation, even when the other unit is shown.
  return {
    f,
    error: parsed.kind !== "empty" && !valid,
    text:
      unit === display || !Number.isFinite(f)
        ? text
        : (display === "°F" ? f : (f - 32) / 1.8).toLocaleString(lang, {
            maximumFractionDigits: 4,
            useGrouping: false,
          }),
  }
}
export function calculate(input: Readings, unit: Unit, lang: string) {
  const reading = gravity(input.gravity, lang)
  const sample = temperature(input.sample, unit, lang)
  const calibration = temperature(input.calibration, unit, lang)
  const error = reading !== undefined && !(reading >= 9000 && reading <= 13000)
  let result
  if (
    reading &&
    !error &&
    !sample.error &&
    !calibration.error &&
    sample.f &&
    calibration.f
  ) {
    const corrected = Math.round(
      (reading * factor(sample.f)) / factor(calibration.f)
    )
    result = { sg: corrected / 10000, change: (corrected - reading) / 10000 }
  }
  return { sample, calibration, error, result }
}
