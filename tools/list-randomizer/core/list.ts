export function readList(text: string) {
  return text.split(/\r\n?|\n/).filter((line) => line.trim())
}

function randomSource(size: number) {
  // Web Crypto limits each request to 65,536 bytes.
  const words = new Uint32Array(Math.min(size, 16384))
  let index = words.length
  return () => {
    if (index === words.length) {
      crypto.getRandomValues(words)
      index = 0
    }
    return words[index++]!
  }
}

export function shuffle(
  items: readonly string[],
  next = randomSource(items.length)
) {
  const result = [...items]
  const range = 2 ** 32
  for (let count = result.length; count > 1; count--) {
    // Reject the incomplete last block so each remaining position is equally likely.
    const limit = range - (range % count)
    let word = next()
    while (word >= limit) word = next()
    const index = word % count
    const last = result[count - 1]!
    result[count - 1] = result[index]!
    result[index] = last
  }
  return result
}
