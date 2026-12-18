export function readWords(text: string, lang: string) {
  if (text.length > 2000) return { error: "long" } as const
  const words: string[][] = []
  const signatures = new Set<string>()
  if (typeof Intl.Segmenter !== "function")
    return { error: "unsupported" } as const
  const segmenter = new Intl.Segmenter(lang)
  for (const [index, raw] of text.split(/\r\n?|\n/).entries()) {
    const word = raw.trim().toLocaleUpperCase(lang).normalize()
    if (!word) continue
    const line = index + 1
    const letters = Array.from(segmenter.segment(word), (c) => c.segment)
    if (
      /\p{Default_Ignorable_Code_Point}/u.test(word) ||
      letters.length < 2 ||
      letters.length > 12 ||
      letters.some((c) => !/^\p{L}[\p{L}\p{M}]*$/u.test(c) || c.length > 8)
    )
      return { error: "invalid", line } as const
    if (new Set(letters).size < 2) return { error: "same", line } as const
    const signature = [...letters].sort().join(" ")
    if (signatures.has(signature)) return { error: "duplicate", line } as const
    signatures.add(signature)
    words.push(letters)
    if (words.length > 12) return { error: "many" } as const
  }
  return { words }
}

export function scramble(word: string[], previous?: string[]) {
  const answer = word.join("")
  const last = previous?.join("")
  const letters = [...word]
  const attempts = word.length === 2 ? 0 : 12
  for (let attempt = 0; attempt < attempts; attempt++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[letters[i], letters[j]] = [letters[j]!, letters[i]!]
    }
    const prompt = letters.join("")
    if (prompt !== answer && prompt !== last) return letters
  }
  // With repeated letters random shuffles can keep producing the same prompt.
  for (let i = 0; i < word.length; i++) {
    for (let j = i + 1; j < word.length; j++) {
      if (word[i] === word[j]) continue
      const changed = [...word]
      ;[changed[i], changed[j]] = [changed[j]!, changed[i]!]
      if (changed.join("") !== last) return changed
    }
  }
  return [...word].reverse()
}
