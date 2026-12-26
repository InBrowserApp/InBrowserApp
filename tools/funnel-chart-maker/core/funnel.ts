import { parseDecimalText } from "@workspace/localized-number"

type Step = { name: string; count: number; base: number; lost: number }

function percentFormatter(lang: string) {
  const formatter = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  return (part: number, base: number) => {
    if (!base) return "—"
    // Round the exact fraction to a basis point. Preserve nonzero and incomplete rates.
    const points = Number(
      (20000n * BigInt(part) + BigInt(base)) / (2n * BigInt(base))
    )
    if (points === 0 && part > 0) return "<" + formatter.format(0.0001)
    if (points === 10000 && part < base) return ">" + formatter.format(0.9999)
    return formatter.format(points / 10000)
  }
}

export function analyze(text: string, title: string, lang: string) {
  const limit = { kind: "limit", field: "data" } as const
  if (title.length > 90 || Array.from(title).length > 45)
    return { kind: "limit", field: "title" } as const
  if (text.length > 5000) return limit
  const steps: Step[] = []
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const [name, raw = "", ...extra] = line
      .split(line.includes("\t") ? "\t" : /[:：]/)
      .map((v) => v.trim())
    const error = { kind: "invalid", line: index + 1 } as const
    if (!name || extra.length) return error
    if (steps.length === 12 || Array.from(name).length > 30) return limit
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || !/^\d{1,12}$/.test(parsed.value))
      return error
    const count = Number(parsed.value)
    const prior = steps.at(-1)
    if (!prior && count === 0) return error
    if (prior && count > prior.count)
      return { kind: "increase", line: index + 1 } as const
    const base = prior?.count ?? count
    steps.push({ name, count, base, lost: base - count })
  }
  if (steps.length < 2) return { kind: "empty" } as const
  const first = steps[0]!.count
  const most = Math.max(...steps.map((s) => s.lost))
  // Compare fractions before rounding so only genuine ties share a highlight.
  const compare = (a: Step, b: Step) =>
    BigInt(a.lost) * BigInt(b.base) - BigInt(b.lost) * BigInt(a.base)
  const highest = steps.reduce((best, s) => (compare(s, best) > 0n ? s : best))
  const percent = percentFormatter(lang)
  const format = new Intl.NumberFormat(lang).format
  const rows = steps.map((s, i) => ({
    name: s.name,
    count: format(s.count),
    share: s.count / first,
    first: percent(s.count, first),
    previous: i ? percent(s.count, s.base) : "—",
    lost: i ? format(s.lost) : "—",
    rate: i ? percent(s.lost, s.base) : "—",
    byCount: s.lost > 0 && s.lost === most,
    byRate: s.lost > 0 && compare(s, highest) === 0n,
  }))
  return { kind: "valid", rows, overall: rows.at(-1)!.first } as const
}

export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
