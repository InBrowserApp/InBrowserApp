import { writeCsv } from "@workspace/record-csv"
export type Row = { phrase: string; count: number }
export function normalize(text: string, lang: string, matchCase: boolean) {
  const value = text.normalize("NFC").replace(/[\p{Zs}\t]+/gu, " ")
  return matchCase ? value : value.toLocaleLowerCase(lang)
}
export function analyze(
  text: string,
  size: number,
  lang: string,
  matchCase: boolean
) {
  if (text.length > 50000) return null
  if (!text) return { rows: [], total: 0 }
  const source = normalize(text, lang, matchCase)
  const counts = new Map<string, number>()
  const starts: number[] = []
  let total = 0
  const segmenter = new Intl.Segmenter(lang, { granularity: "word" })
  for (const { segment, index, isWordLike } of segmenter.segment(source)) {
    if (!isWordLike) {
      if (segment !== " ") starts.length = 0
      continue
    }
    starts.push(index)
    if (starts.length === size) {
      // Slice the source to preserve adjacent words in scripts without spaces.
      const phrase = source.slice(starts.shift()!, index + segment.length)
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1)
      total++
    }
  }
  const rows = Array.from(counts, ([phrase, count]) => ({
    phrase,
    count,
  })).sort((a, b) => b.count - a.count)
  return { rows, total }
}
export function share(count: number, total: number) {
  const scale = count * 10000 < total ? 1000 : 100
  return Math.round((count * 100 * scale) / total) / scale
}
export function csv(headers: string[], rows: Row[], total: number) {
  const body = writeCsv(
    headers,
    rows.map(({ phrase, count }) => [phrase, count, share(count, total)])
  )
  return new Blob(["\uFEFF", body], { type: "text/csv;charset=utf-8" })
}
