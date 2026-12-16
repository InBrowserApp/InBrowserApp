const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" })

export function characters(text: string) {
  return Array.from(
    segmenter.segment(text.normalize("NFC")),
    (part) => part.segment
  )
}

export function score(target: string[], typed: string[], ms: number) {
  const correct = typed.filter((letter, i) => letter === target[i]).length
  const cpm = ms > 0 ? (correct * 60000) / ms : 0
  return {
    accuracy: typed.length ? correct / typed.length : null,
    cpm: Math.round(cpm),
    wpm: Math.round(cpm / 5),
  }
}
