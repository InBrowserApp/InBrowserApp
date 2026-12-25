import { parseDecimalText } from "@workspace/localized-number"
export type Input = { total: string; missed: string; threshold: string }

export function grade(input: Input, lang: string) {
  function read(raw: string, max: number, min = 0, places = 0) {
    const text = raw.trim().normalize("NFKC")
    if (!text) return undefined
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || /[eE]/.test(text)) return null
    const value = Number(parsed.value)
    const fraction = parsed.value.split(".")[1] ?? ""
    return fraction.length <= places && value >= min && value <= max
      ? value
      : null
  }
  const total = read(input.total, 1000, 1)
  const missed = read(input.missed, total ?? 1000)
  const threshold = read(input.threshold, 100, 0, 2)
  const errors = {
    total: total === null,
    missed: missed === null,
    threshold: threshold === null,
  }
  if (!total) return { errors }
  // Compare whole question counts using hundredths of a percent.
  const minimum =
    threshold == null
      ? undefined
      : Math.ceil((total * Math.round(threshold * 100)) / 10000)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const rows = Array.from({ length: total + 1 }, (_, i) => {
    const correct = total - i
    return {
      missed: i,
      correct,
      score: percent.format(correct / total),
      passed: minimum === undefined ? undefined : correct >= minimum,
    }
  })
  return {
    errors,
    rows,
    minimum,
    maximum: minimum === undefined ? undefined : total - minimum,
    selected: missed == null ? undefined : rows[missed],
    threshold: threshold ?? undefined,
  }
}
