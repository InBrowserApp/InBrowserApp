export function readItems(text: string) {
  if (text.length > 20000) return { error: "tooMany" } as const
  const items = new Set<string>()
  const lines = text.split(/\r\n?|\n/)
  for (const [index, line] of lines.entries()) {
    const item = line.replace(/\s+/gu, " ").trim().normalize()
    if (!item) continue
    if (Array.from(item).length > 16)
      return { error: "tooLong", line: index + 1 } as const
    items.add(item)
    if (items.size > 500) return { error: "tooMany" } as const
  }
  return { items: [...items] }
}

export const maxCards = 50
export type Card = (string | null)[]
export function makeCards(items: string[], needed: number, free: boolean) {
  const cards: Card[] = []
  const seen = new Set<string>()
  const pool = [...items]
  while (cards.length < maxCards) {
    // Sample without replacement. Only the prefix goes on the card.
    for (let i = 0; i < needed; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i))
      const tmp = pool[i]!
      pool[i] = pool[j]!
      pool[j] = tmp
    }
    const card: Card = pool.slice(0, needed)
    const key = JSON.stringify(card)
    if (seen.has(key)) continue
    seen.add(key)
    if (free) card.splice(needed / 2, 0, null)
    cards.push(card)
  }
  return cards
}
