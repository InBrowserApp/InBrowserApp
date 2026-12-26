import { parseDecimalText } from "@workspace/localized-number"

export const sizes = {
  us: Array.from({ length: 65 }, (_, i) => i / 4),
  uk: Array.from(
    { length: 51 },
    (_, i) => String.fromCharCode(65 + Math.floor(i / 2)) + (i % 2 ? "½" : "")
  ),
  eu: Array.from({ length: 43 }, (_, i) => i + 36),
}
export const dimensions = ["diameter", "circumference"] as const
export type Unit = keyof typeof sizes | (typeof dimensions)[number]
const usStep = 0.8128 / 4
const ukStep = 1.25 / 2
const ukCircumference = (index: number) => 37.5 + ukStep * index
const hundredths = (n: number) => Math.round(n * 100) / 100
// Include both rounded measurements of each chart endpoint when pasted back.
export const ranges = {
  diameter: [hundredths(36 / Math.PI), hundredths(78 / Math.PI)],
  circumference: [36, hundredths(hundredths(78 / Math.PI) * Math.PI)],
} as const

function calculate(circumference: number) {
  const diameter = circumference / Math.PI
  // Remove floating-point noise at exact half steps before rounding up.
  const usIndex = Math.round(Number(((diameter - 11.63) / usStep).toFixed(12)))
  const ukIndex = Math.round((circumference - 37.5) / ukStep)
  return {
    us: sizes.us[usIndex],
    uk: sizes.uk[ukIndex],
    eu: Math.round(circumference),
    diameter,
    circumference,
  }
}
export const chart = sizes.us.map((_, i) =>
  calculate((11.63 + usStep * i) * Math.PI)
)

export function convert(unit: Unit, raw: string, lang: string) {
  if (!raw.trim()) return "empty"
  if (unit === "us") return chart[Number(raw) * 4]!
  if (unit === "uk") return calculate(ukCircumference(sizes.uk.indexOf(raw)))
  if (unit === "eu") return calculate(Number(raw))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return "invalid"
  const n = Number(parsed.value)
  const [min, max] = ranges[unit]
  if (n < min || n > max) return "invalid"
  return calculate(unit === "diameter" ? n * Math.PI : n)
}
