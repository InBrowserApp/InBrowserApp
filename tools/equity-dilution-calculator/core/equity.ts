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

// Each 24-character input contributes up to 24 whole and 23 fractional
// digits to a sum. Allow a carry per round and room for the starting stake.
export const maxRounds = 10
const D = Decimal.clone({ precision: 48 * maxRounds + 32 })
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
  let retained = new D(1)
  let total = new D(1)
  const weights: Decimal[] = []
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
    // Keep a common denominator. Rounding recurring ratios between rounds
    // can change the last displayed digit, even for an exact decimal tie.
    for (const [i, weight] of weights.entries()) weights[i] = weight.times(pre)
    weights.push(raise.times(total))
    retained = retained.times(pre)
    total = total.times(post)
    rows.push({
      issued: raise.times(100).div(post),
      after: start.times(retained).div(total),
    })
  }
  if (missing || !start) return { rows }
  const lost = total.minus(retained)
  return {
    rows,
    result: {
      final: start.times(retained).div(total),
      drop: start.times(lost).div(total),
      dilution: lost.times(100).div(total),
      other: new D(100).minus(start).times(retained).div(total),
      investors: weights.map((weight) => weight.times(100).div(total)),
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
