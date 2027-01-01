import { parseDecimalText } from "@workspace/localized-number"
export const shapes = ["rectangle", "round", "square", "oval"] as const
export type Shape = (typeof shapes)[number]
export type Unit = "cm" | "in"
export type Field = "length" | "width" | "drop" | "clothLength" | "clothWidth"
export type Input = Record<Field, { text: string; unit: Unit }>
export function measurements(sample: boolean): Input {
  const cm = (text: string) => ({
    unit: "cm" as const,
    text: sample ? text : "",
  })
  return {
    length: cm("180"),
    width: cm("90"),
    drop: cm("25"),
    clothLength: cm("220"),
    clothWidth: cm("150"),
  }
}
// Millionths of a centimeter keep matching edges exact across both units.
const scale = { cm: 1000000, in: 2540000 }
export function calculate(
  input: Input,
  shape: Shape,
  check: boolean,
  unit: Unit,
  lang: string
) {
  const single = shape === "round" || shape === "square"
  const errors = new Set<Field>()
  const display: Partial<Record<Field, string>> = {}
  const format = (n: number, digits = 4) => {
    const value = n / scale[unit]
    return value.toLocaleString(lang, {
      useGrouping: false,
      ...(digits < 7 && value > 0 && value < 0.001
        ? { maximumSignificantDigits: 3 }
        : { maximumFractionDigits: digits }),
    })
  }
  function read(k: Field) {
    const { text, unit: source } = input[k]
    display[k] = text
    const raw = text.trim()
    if (!raw) return
    const parsed =
      raw.length <= 24
        ? parseDecimalText(
            raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    const n =
      parsed?.kind === "valid" && /^\d+(?:\.\d{0,4})?$/.test(parsed.value)
        ? Number(parsed.value)
        : NaN
    if (!(n <= 10000 && (k === "drop" || n > 0))) {
      errors.add(k)
      return
    }
    const value = Math.round(n * scale[source])
    if (source !== unit) display[k] = format(value)
    return value
  }
  const length = read("length")
  const width = single ? length : read("width")
  const drop = check ? undefined : read("drop")
  function dimension(
    k: "clothLength" | "clothWidth",
    side: number | undefined
  ) {
    if (check) return read(k)
    return side && drop !== undefined ? side + 2 * drop : undefined
  }
  const clothLength = dimension("clothLength", length)
  const clothWidth = single ? clothLength : dimension("clothWidth", width)
  const result =
    length && width && clothLength && clothWidth
      ? {
          length,
          width,
          clothLength,
          clothWidth,
          ends: (clothLength - length) / 2,
          sides: (clothWidth - width) / 2,
        }
      : null
  // Keep distinct measurements visible when the rounded conversion would hide a gap.
  const coincides = (a: number, b: number) => a !== b && format(a) === format(b)
  const digits =
    result &&
    (coincides(result.length, result.clothLength) ||
      coincides(result.width, result.clothWidth))
      ? 7
      : 4
  if (result && digits === 7) {
    for (const k of ["length", "width", "clothLength", "clothWidth"] as const) {
      if (display[k] !== undefined && input[k].unit !== unit)
        display[k] = format(result[k], digits)
    }
  }
  return { result, format, digits, single, display, errors }
}
export type Fit = NonNullable<ReturnType<typeof calculate>["result"]>
