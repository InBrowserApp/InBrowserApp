import { parseDecimalText } from "@workspace/localized-number"

export function read(raw: string, lang: string) {
  const text = raw.trim().replace(/^−/, "-")
  if (!text) return null
  if (text.length > 20 || /e/i.test(text)) return NaN
  const options = { allowGrouping: false }
  let parsed = parseDecimalText(text, lang, options)
  if (
    parsed.kind !== "valid" &&
    parseDecimalText(text, lang).kind !== "valid"
  ) {
    parsed = parseDecimalText(text, "en", options)
  }
  if (parsed.kind !== "valid") return NaN
  const level = Number(parsed.value)
  return level >= -200 && level <= 300 ? level : NaN
}

export function calculate(values: (number | null)[], subtract: boolean) {
  const levels = values.filter((v) => v !== null)
  if (levels.length < 2 || levels.some(Number.isNaN)) return null
  if (subtract) {
    const total = levels[0]!
    const gap = total - levels[1]!
    if (gap <= 0) return "order"
    // expm1 preserves the difference between nearly equal intensities.
    const fraction = -Math.expm1((-gap * Math.LN10) / 10)
    return { level: total + 10 * Math.log10(fraction), difference: gap }
  }
  const max = Math.max(...levels)
  const rest = levels.slice()
  rest.splice(rest.indexOf(max), 1)
  const ratio = rest.reduce((sum, value) => sum + 10 ** ((value - max) / 10), 0)
  const increase = (10 * Math.log1p(ratio)) / Math.LN10
  return { level: max + increase, difference: increase }
}
