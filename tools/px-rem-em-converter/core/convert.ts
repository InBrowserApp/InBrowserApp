export const units = ["px", "rem", "em"] as const
type Unit = (typeof units)[number]
export type Source = { unit: Unit; text: string }

type Conversion = {
  values: Partial<Record<Unit, string>>
  error?: "valueError" | "rangeError"
}

export function readFontSize(text: string) {
  const size = Number(text)
  return Number.isFinite(size) && size > 0 ? size : undefined
}

function format(value: number) {
  return String(Number(value.toPrecision(12)))
}

export function convert(
  { unit, text }: Source,
  rootSize: number | undefined,
  referenceSize: number | undefined
): Conversion {
  const values: Conversion["values"] = {}
  if (text.trim() === "") return { values }
  const value = Number(text)
  if (!Number.isFinite(value)) return { values, error: "valueError" }

  const bases = { px: 1, rem: rootSize, em: referenceSize }
  values[unit] = String(value)
  const sourceBase = bases[unit]
  if (sourceBase === undefined) return { values }

  const pixels = value * sourceBase
  const usablePixels = Number.isFinite(pixels) && (pixels !== 0 || value === 0)
  let error: Conversion["error"]
  for (const target of units) {
    const base = bases[target]
    if (target === unit || base === undefined) continue
    const converted = usablePixels ? pixels / base : value * (sourceBase / base)
    if (Number.isFinite(converted)) {
      values[target] = format(converted)
    } else {
      error = "rangeError"
    }
  }
  return { values, error }
}
