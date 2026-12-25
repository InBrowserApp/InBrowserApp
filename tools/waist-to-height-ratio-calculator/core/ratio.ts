import { readMeasurement, toInches } from "@workspace/body-measurements"

export type Unit = "cm" | "in"
const fields = ["height", "waist"] as const
type Field = (typeof fields)[number]
export type Measurements = Partial<Record<Field, { text: string; unit: Unit }>>
export const sample: Measurements = {
  height: { text: "180", unit: "cm" },
  waist: { text: "81", unit: "cm" },
}

export const categories = ["below", "healthy", "increased", "high"] as const
type Length = NonNullable<ReturnType<typeof readMeasurement>>

function category(value: Length): (typeof categories)[number] {
  if (value.lt(0.4)) return "below"
  if (value.lt(0.5)) return "healthy"
  if (value.lt(0.6)) return "increased"
  return "high"
}

export function calculate(input: Measurements, unit: Unit, lang: string) {
  const format = (n: Length, places: number) =>
    n.toNumber().toLocaleString(lang, {
      maximumFractionDigits: places,
      useGrouping: false,
    })
  const display = (cm: Length) => (unit === "cm" ? cm : cm.div(2.54))
  // Convert from the original input on each switch, without rounding the stored measurements.
  const rows = fields.map((key) => {
    const source = input[key]
    const value = source && readMeasurement(source.text, lang)
    if (!value) return { key, text: source?.text ?? "", cm: undefined }
    const cm = value.times(source.unit === "in" ? 2.54 : 1)
    const min = key === "height" ? 50 : 10
    const valid = cm.gte(min) && cm.lte(300)
    const text =
      source.unit === unit || !cm.isFinite()
        ? source.text
        : format(
            valid && unit === "in" ? toInches(cm, [min, 300]) : display(cm),
            6
          )
    return { key, text, cm: valid ? cm : null }
  })
  const [height, waist] = rows.map((row) => row.cm)
  if (!height || !waist) return { rows }
  const ratio = waist.div(height)
  const band = category(ratio)
  const rounded = ratio.toDecimalPlaces(3)
  const result = {
    value: (category(rounded) === band ? "" : "< ") + format(rounded, 3),
    category: band,
    half: format(display(height).div(2), 3) + " " + unit,
  }
  return { rows, result }
}
