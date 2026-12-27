import { syllable } from "syllable"

export function analyze(text: string) {
  const long: { start: number; text: string; count: number }[] = []
  const cache = new Map<string, number>()
  let sentences = 0
  let words = 0
  let syllables = 0
  const segmenter = new Intl.Segmenter("en", { granularity: "sentence" })
  for (const { segment, index } of segmenter.segment(text)) {
    const tokens = segment
      .normalize("NFC")
      .match(/\p{Script=Latin}+(?:['’]\p{Script=Latin}+)*/gu)
    if (!tokens) continue
    sentences++
    words += tokens.length
    for (const token of tokens) {
      const key = token.toLowerCase()
      let count = cache.get(key)
      if (count === undefined) {
        // The spelling rules can take quadratic time on long consonant runs.
        count =
          key.length > 100
            ? key.match(/[aeiouy]+/g)?.length || 1
            : Math.max(1, syllable(key))
        cache.set(key, count)
      }
      syllables += count
    }
    if (tokens.length > 20) {
      const line = segment.trim()
      long.push({
        start: index + segment.indexOf(line),
        text: line,
        count: tokens.length,
      })
    }
  }
  if (!words) return null
  const length = words / sentences
  const complexity = syllables / words
  return {
    words,
    sentences,
    syllables,
    ease: 206.835 - 1.015 * length - 84.6 * complexity,
    grade: 0.39 * length + 11.8 * complexity - 15.59,
    long: long.sort((a, b) => b.count - a.count).slice(0, 3),
  }
}
