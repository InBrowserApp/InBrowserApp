import { parseDecimalText } from "@workspace/localized-number"

export type Inputs = Record<
  "width" | "height" | "angle" | "diagonal" | "distance",
  string
>
export type Source = "horizontal" | "vertical" | "monitor"
export type Unit = "cm" | "in"
export const initial: Inputs = {
  width: "16",
  height: "9",
  angle: "90",
  diagonal: "27",
  distance: "60",
}

function positive(raw: string, lang: string) {
  const text = raw.trim()
  if (text.length > 24 || /[eE]/.test(text)) return
  const options = { allowGrouping: false }
  let parsed = parseDecimalText(text, lang, options)
  // Some game settings use a decimal point even in comma-decimal locales.
  if (parsed.kind === "invalid" && text.includes("."))
    parsed = parseDecimalText(text, "en", options)
  if (parsed.kind === "valid" && Number(parsed.value) > 0)
    return Number(parsed.value)
  return undefined
}

export function convertDistance(raw: string, from: Unit, lang: string) {
  const n = positive(raw, lang)
  if (!n) return raw
  return (from === "cm" ? n / 2.54 : n * 2.54).toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
}

const halfDegree = Math.PI / 360

export function calculate(
  input: Inputs,
  source: Source,
  unit: Unit,
  lang: string
) {
  const errors: Partial<
    Record<keyof Inputs, "angleError" | "ratioError" | "lengthError">
  > = {}
  function read(key: keyof Inputs) {
    if (!input[key].trim()) return
    const n = positive(input[key], lang)
    if (key === "width" || key === "height") {
      if (!Number.isSafeInteger(n)) errors[key] = "ratioError"
    } else if (key === "angle") {
      if (!n || n >= 180) errors[key] = "angleError"
    } else if (!n) errors[key] = "lengthError"
    return errors[key] ? undefined : n
  }
  const w = read("width")
  const h = read("height")
  if (source === "monitor") {
    const diagonal = read("diagonal")
    const distance = read("distance")
    if (!w || !h || !diagonal || !distance) return { errors }
    const size = unit === "cm" ? diagonal * 2.54 : diagonal
    const scale = size / (2 * distance * Math.hypot(w, h))
    return {
      errors,
      horizontal: Math.atan(scale * w) / halfDegree,
      vertical: Math.atan(scale * h) / halfDegree,
    }
  }
  const angle = read("angle")
  if (!w || !h || !angle) return { errors }
  const axis = source === "horizontal" ? w : h
  // Preserve the entered angle at rounding boundaries, including square views.
  const project = (side: number) =>
    side === axis
      ? angle
      : Math.atan(Math.tan(angle * halfDegree) * (side / axis)) / halfDegree
  return { errors, horizontal: project(w), vertical: project(h) }
}

export function degrees(angle: number, lang: string) {
  const format = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 2 }) + "°"
  if (angle < 0.005) return "< " + format(0.01)
  if (angle >= 179.995) return "> " + format(179.99)
  return format(angle)
}
