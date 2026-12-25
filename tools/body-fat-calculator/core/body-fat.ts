import { readMeasurement } from "@workspace/body-measurements"

export type Unit = "cm" | "in"
export type Formula = "men" | "women"
export const fields = {
  men: ["height", "neck", "abdomen"],
  women: ["height", "neck", "waist", "hips"],
} as const
export type Field = (typeof fields)[Formula][number]
export type Measurements = Partial<Record<Field, { text: string; unit: Unit }>>
export const sample: Record<Formula, Measurements> = {
  men: {
    height: { text: "178", unit: "cm" },
    neck: { text: "38", unit: "cm" },
    abdomen: { text: "86", unit: "cm" },
  },
  women: {
    height: { text: "165", unit: "cm" },
    neck: { text: "33", unit: "cm" },
    waist: { text: "72", unit: "cm" },
    hips: { text: "98", unit: "cm" },
  },
}

export function estimate(
  height: number,
  neck: number,
  waist: number,
  hips?: number
) {
  // Catch inch values entered as cm and misplaced decimals in this adult-only tool.
  if (
    height < 100 ||
    neck < 10 ||
    waist < 10 ||
    (hips !== undefined && hips < 10)
  )
    return null
  const span = waist + (hips ?? 0) - neck
  if (span <= 0) return null
  const density =
    hips === undefined
      ? 1.0324 - 0.19077 * Math.log10(span) + 0.15456 * Math.log10(height)
      : 1.29579 - 0.35004 * Math.log10(span) + 0.221 * Math.log10(height)
  const percent = 495 / density - 450
  return percent >= 0.05 && percent < 99.95 ? percent : null
}

// Keep each original entry in its input unit. Changing the display unit never rounds the calculation.
export function measurement(
  input: Measurements[Field],
  unit: Unit,
  lang: string
) {
  const parsed = input && readMeasurement(input.text, lang)
  if (!parsed) return { text: input?.text ?? "", cm: undefined }
  const cm = parsed.times(input.unit === "in" ? 2.54 : 1)
  if (!cm.isFinite()) return { text: input.text, cm: null }
  const text =
    input.unit === unit
      ? input.text
      : (unit === "in" ? cm.div(2.54) : cm).toNumber().toLocaleString(lang, {
          maximumFractionDigits: 6,
          useGrouping: false,
        })
  return { text, cm: cm.gt(0) && cm.lte(300) ? cm.toNumber() : null }
}
