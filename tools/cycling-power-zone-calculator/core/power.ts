import { parseDecimalText } from "@workspace/localized-number"
export type Source = "known" | "test"
const limits = [55, 75, 90, 105, 120]
export function calculate(raw: string, source: Source, lang: string) {
  const text = raw.trim().replace(/[０-９]/g, (c) => c.normalize("NFKC"))
  if (!text) return
  if (!/^\p{Nd}{1,4}$/u.test(text)) return null
  const parsed = parseDecimalText(text, lang === "th" ? "th-u-nu-thai" : lang, {
    allowGrouping: false,
  })
  const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
  if (!(n >= 10 && n <= 2000)) return null
  const ftp = source === "known" ? n : Math.round((n * 95) / 100)
  const cuts = limits.map((percent) => Math.floor((ftp * percent) / 100))
  const ranges = cuts.map((high, i) => ({
    low: (cuts[i - 1] ?? -1) + 1,
    high,
    percent: limits[i]!,
  }))
  return { ftp, ranges, above: cuts[4]! + 1 }
}
