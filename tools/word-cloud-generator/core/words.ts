export const textLimit = 50000
export const ignoreLimit = 2000
export type Term = { word: string; count: number }
export function analyze(text: string, ignore: string, lang: string) {
  if (text.length > textLimit || ignore.length > ignoreLimit) return null
  const segmenter = new Intl.Segmenter(lang, { granularity: "word" })
  function* words(source: string) {
    for (const part of segmenter.segment(source.normalize("NFC"))) {
      if (part.isWordLike && /\p{L}/u.test(part.segment))
        yield part.segment.toLocaleLowerCase(lang)
    }
  }
  const excluded = new Set(words(ignore))
  const counts = new Map<string, number>()
  for (const word of words(text)) {
    if (!excluded.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1)
  }
  return Array.from(counts, ([word, count]) => ({ word, count })).sort(
    (a, b) => b.count - a.count
  )
}
