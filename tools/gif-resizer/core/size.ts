import { parseDecimalText } from "@workspace/localized-number"
export type Size = { width: number; height: number }
export type Source = Size & { count: number }
export type Fields = { width: string; height: string }

export function scaled(source: Size, numerator: number, denominator = 1) {
  return {
    width: String(
      Math.max(1, Math.round((source.width * numerator) / denominator))
    ),
    height: String(
      Math.max(1, Math.round((source.height * numerator) / denominator))
    ),
  }
}

function dimension(value: string) {
  const n = Number(value)
  return /^\d+$/.test(value) && n > 0 && n <= 4096 ? n : 0
}
export function adjust(
  source: Size,
  key: keyof Size,
  value: string,
  lang = "en"
): Fields {
  const parsed = parseDecimalText(value, lang, { allowGrouping: false })
  if (parsed.kind === "valid" && /^\p{Nd}+$/u.test(value)) value = parsed.value
  const n = dimension(value)
  const fields = n ? scaled(source, n, source[key]) : { width: "", height: "" }
  return { ...fields, [key]: value }
}

export function tooLarge({ width, height }: Size, count: number) {
  return width > 4096 || height > 4096 || width * height * count > 100_000_000
}

export function target(source: Source, fields: Fields) {
  const width = dimension(fields.width)
  const height = dimension(fields.height)
  if (!width || !height) return "size"
  if (width === source.width && height === source.height) return "same"
  if (tooLarge({ width, height }, source.count)) return "limit"
  return { width, height }
}
