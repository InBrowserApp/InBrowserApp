import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Round = { basis: "pre" | "post"; value: string; raise: string }
export type Scenario = { start: string; rounds: Round[] }
export const blank: Round = { basis: "pre", value: "", raise: "" }
export const example: Scenario = {
  start: "60",
  rounds: [
    { basis: "pre", value: "4", raise: "1" },
    { basis: "post", value: "10", raise: "2" },
  ],
}

const D = Decimal.clone({ precision: 56 })
function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return
  if (text.length > 24 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const value = new D(parsed.value)
  return value.gt(0) ? value : null
}

export function calculate(input: Scenario, lang: string) {
  const rows: { issued: Decimal; after: Decimal }[] = []
  const start = read(input.start, lang)
  if (start === null || start?.gt(100))
    return { rows, field: "start", error: "invalidStart" as const }
  let remaining = new D(1)
  const investors: Decimal[] = []
  let missing = !start
  for (const [index, round] of input.rounds.entries()) {
    const value = read(round.value, lang)
    const raise = read(round.raise, lang)
    if (value === null || raise === null)
      return {
        rows,
        field: (value === null ? "value" : "raise") + index,
        error: "positive" as const,
      }
    if (!value || !raise) {
      missing = true
      continue
    }
    const pre = round.basis === "pre" ? value : value.minus(raise)
    if (pre.lte(0))
      return { rows, field: "value" + index, error: "invalidPost" as const }
    if (missing || !start) continue
    const post = pre.plus(raise)
    const kept = pre.div(post)
    const issued = raise.div(post).times(100)
    remaining = remaining.times(kept)
    // Each subsequent round dilutes all earlier investors at the same rate.
    for (const [i, stake] of investors.entries())
      investors[i] = stake.times(kept)
    investors.push(issued)
    rows.push({ issued, after: start.times(remaining) })
  }
  if (missing || !start) return { rows }
  const final = start.times(remaining)
  return {
    rows,
    result: {
      final,
      drop: start.minus(final),
      dilution: new D(1).minus(remaining).times(100),
      other: new D(100).minus(start).times(remaining),
      investors,
    },
  }
}

export function format(value: Decimal, lang: string, percent = true) {
  const formatter = new Intl.NumberFormat(lang, {
    style: percent ? "percent" : "decimal",
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const show = (v: number) => formatter.format(percent ? v / 100 : v)
  if (value.gt(0) && value.lt("0.0001")) return "<" + show(0.0001)
  if (value.lt(100) && value.gt("99.9999")) return ">" + show(99.9999)
  return show(value.toDecimalPlaces(4).toNumber())
}
