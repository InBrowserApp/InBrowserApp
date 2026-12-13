export function entries(text: string) {
  return text
    .split(/\r\n?|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

function randomWord() {
  return crypto.getRandomValues(new Uint32Array(1))[0]!
}

// Discard the incomplete last range so every entry has the same chance.
export function pickIndex(count: number, next = randomWord) {
  const range = 2 ** 32
  const limit = range - (range % count)
  let word = next()
  while (word >= limit) word = next()
  return word % count
}
