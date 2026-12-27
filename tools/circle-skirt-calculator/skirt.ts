import { parseDecimalText } from "@workspace/localized-number"

export const degrees = { quarter: 90, half: 180, threeQuarter: 270, full: 360 }
export type Style = keyof typeof degrees
export type Unit = "cm" | "in"
export const fields = ["waist", "length", "seam", "hem"] as const
type Field = (typeof fields)[number]
type Input = Record<Field, { text: string; unit: Unit }>

export function measurements(sample: boolean): Input {
  const cm = (value: string) => ({
    text: sample ? value : "",
    unit: "cm" as const,
  })
  return { waist: cm("72"), length: cm("60"), seam: cm("1"), hem: cm("2") }
}

export function format(value: number, lang: string, precision = 2) {
  return value.toLocaleString(lang, {
    useGrouping: false,
    ...(value > 0 && value < 10 ** -precision
      ? { maximumSignificantDigits: 3 }
      : { maximumFractionDigits: precision }),
  })
}

export function calculate(
  input: Input,
  style: Style,
  unit: Unit,
  lang: string
) {
  const display = {} as Record<Field, string>
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "tooLarge">
  > = {}
  const factor = unit === "cm" ? 1 : 2.54
  // Keep each entry in its original unit so toggling never rounds the pattern.
  function read(key: Field) {
    const { text, unit: source } = input[key]
    display[key] = text
    const optional = key === "hem" || key === "seam"
    const raw = text.trim()
    if (!raw) return optional ? 0 : undefined
    if (raw.length <= 24 && !/e/i.test(raw)) {
      const normalized = raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      const parsed = parseDecimalText(normalized, lang, {
        allowGrouping: false,
      })
      const value = parsed.kind === "valid" ? Number(parsed.value) : NaN
      if (value > 0 || (optional && value === 0)) {
        const cm = source === "cm" ? value : value * 2.54
        if (source !== unit) display[key] = format(cm / factor, lang, 4)
        return cm
      }
    }
    errors[key] = optional ? "nonnegative" : "positive"
    return undefined
  }
  const waist = read("waist"),
    length = read("length"),
    seam = read("seam"),
    hem = read("hem")
  const angle = (degrees[style] * Math.PI) / 180
  const radius = waist && waist / angle
  if (radius && seam !== undefined && seam >= radius) errors.seam = "tooLarge"
  if (
    !radius ||
    !length ||
    seam === undefined ||
    hem === undefined ||
    errors.seam
  )
    return {
      display,
      errors,
      seamLimit:
        errors.seam === "tooLarge" && radius ? radius / factor : undefined,
    }
  const finished = radius + length
  return {
    display,
    errors,
    result: {
      inner: (radius - seam) / factor,
      outer: (finished + hem) / factor,
      radius: radius / factor,
      finished: finished / factor,
      sweep: (finished * angle) / factor,
    },
  }
}
