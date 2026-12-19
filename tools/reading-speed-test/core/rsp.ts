export function counts(paragraphs: string[], lang: string) {
  const text = paragraphs.join("\n")
  let words = 0
  let characters = 0
  for (const part of new Intl.Segmenter(lang, { granularity: "word" }).segment(
    text
  )) {
    if (part.isWordLike) words++
  }
  for (const part of new Intl.Segmenter(lang, {
    granularity: "grapheme",
  }).segment(text)) {
    if (part.segment.trim()) characters++
  }
  return { words, characters }
}

export function speed(count: number, ms: number) {
  return Math.round((count * 60000) / ms)
}
