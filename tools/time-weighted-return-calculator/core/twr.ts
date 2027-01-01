import { fixed, moneyFormatter, rounded } from "@workspace/cash-flows"

type Problem = {
  kind: "limit" | "lineError" | "overdrawn" | "unfunded"
  line: number
}
type Period = {
  line: string
  start: string
  value: string
  flow: string
  return: string
}
type Result = {
  rate: string
  ending: string
  net: string
  gain: string
  periods: Period[]
}

function halfWidth(text: string) {
  return text.replace(/[０-９．，＋－；　]+/g, (part) => part.normalize("NFKC"))
}

export function calculate(
  opening: string,
  rows: string,
  lang: string
): { openingError?: boolean; problem?: Problem; result?: Result } {
  const initial = fixed(halfWidth(opening), lang, 2)
  if (!initial || initial < 0n) return { openingError: !!opening.trim() }
  if (!rows.trim()) return {}
  const lines = rows.length <= 20000 ? rows.trimEnd().split(/\r\n?|\n/) : null
  if (!lines || lines.length > 500)
    return { problem: { kind: "limit", line: 0 } }
  const money = moneyFormatter(lang)
  const pct = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  }).format
  function rate(end: bigint, start: bigint) {
    const change = end - start
    const r = rounded(change * 1000000n, start)
    if (r > 10000000000n) return "> " + pct(10000)
    if (r === -1000000n && end) return "> " + pct(-1)
    if (!r && change)
      return change > 0n
        ? pct(0) + " < r < " + pct(0.000001)
        : pct(-0.000001) + " < r < " + pct(0)
    return pct(Number(r) / 1000000)
  }
  let balance = initial,
    net = 0n,
    numerator = 1n,
    denominator = 1n
  const periods: Period[] = []
  for (const [i, row] of lines.entries()) {
    const line = i + 1
    const match = /^([^;\s]+)(?:[ \t]*;[ \t]*|[ \t]+)(\S+)$/.exec(
      halfWidth(row.trim())
    )
    const value = match && fixed(match[1]!, lang, 2)
    const flow = match && fixed(match[2]!, lang, 2)
    if (value === null || value < 0n || flow === null)
      return { problem: { kind: "lineError", line } }
    const after = value + flow
    if (after < 0n) return { problem: { kind: "overdrawn", line } }
    if (!after && line < lines.length)
      return { problem: { kind: "unfunded", line } }
    periods.push({
      line: line.toLocaleString(lang),
      start: money(balance),
      value: money(value),
      flow: money(flow),
      return: rate(value, balance),
    })
    // Keep the exact ratio of products until the final percentage is formatted.
    numerator *= value
    denominator *= balance
    net += flow
    balance = after
  }
  return {
    result: {
      rate: rate(numerator, denominator),
      ending: money(balance),
      net: money(net),
      gain: money(balance - initial - net),
      periods,
    },
  }
}
