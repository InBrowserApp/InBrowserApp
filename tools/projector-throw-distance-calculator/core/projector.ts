import { parseDecimalText } from "@workspace/localized-number"

export const modes = ["distance", "size", "ratio"] as const
export type Mode = (typeof modes)[number]
export const aspects = [
  "16:9",
  "16:10",
  "4:3",
  "1:1",
  "21:9",
  "2.35:1",
] as const
export type Field = "diagonal" | "distance" | "min" | "max"
export const blank = { diagonal: "", distance: "", min: "", max: "" }
export function example(lang: string) {
  return {
    diagonal: "100",
    distance: "3",
    min: (1.2).toLocaleString(lang),
    max: (1.5).toLocaleString(lang),
  }
}
export const units = { m: 1, ft: 0.3048 }
export type Unit = keyof typeof units
const inch = 0.0254

function parse(raw: string, lang: string) {
  if (raw.length > 32 || /[eE]/.test(raw)) return
  const parsed = parseDecimalText(
    raw,
    /^[0-9]*\.[0-9]+$/.test(raw) ? "en" : lang,
    { allowGrouping: false }
  )
  if (parsed.kind === "valid" && Number(parsed.value) > 0)
    return Number(parsed.value)
  return undefined
}
export function convert(raw: string, unit: Unit, lang: string) {
  const value = parse(raw.trim(), lang)
  if (!value) return raw
  const converted = unit === "m" ? value * units.ft : value / units.ft
  return converted.toLocaleString(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
}
export function calculate(
  input: typeof blank,
  mode: Mode,
  aspect: (typeof aspects)[number],
  unit: Unit,
  lang: string
) {
  const errors: Partial<Record<Field, "order" | "positive">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const n = parse(raw, lang)
    if (!n) errors[key] = "positive"
    return n
  }
  const diagonal = mode === "size" ? undefined : read("diagonal")
  const distance = mode === "distance" ? undefined : read("distance")
  const low = mode === "ratio" ? undefined : read("min")
  const high = mode === "ratio" ? undefined : (read("max") ?? low)
  if (low && high && high < low) errors.max = "order"
  if (Object.keys(errors).length) return { errors }
  const [w = 1, h = 1] = aspect.split(":").map(Number)
  const factor = Math.hypot(w, h) / w
  const width = diagonal && (diagonal * inch) / factor
  const meters = distance && distance * units[unit]
  function dimensions(a: number, b = a) {
    return {
      width: [a, b],
      height: [(a * h) / w, (b * h) / w],
      diagonal: [(a * factor) / inch, (b * factor) / inch],
    }
  }
  if (width && meters)
    return {
      errors,
      result: {
        ...dimensions(width),
        distance: [meters],
        ratio: [meters / width],
      },
    }
  if (!low || !high) return { errors }
  const ratio = [low, high]
  if (width)
    return {
      errors,
      result: {
        ...dimensions(width),
        distance: [width * low, width * high],
        ratio,
      },
    }
  if (meters)
    return {
      errors,
      result: {
        ...dimensions(meters / high, meters / low),
        distance: [meters],
        ratio,
      },
    }
  return { errors }
}
