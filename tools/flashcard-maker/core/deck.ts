export type Card = { question: string; answer: string }

export function parseDeck(text: string) {
  if (text.length > 100000) return { kind: "limit" } as const
  const cards: Card[] = []
  for (const [index, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (cards.length === 1000) return { kind: "limit" } as const
    // A spreadsheet cell can itself contain vertical bars.
    const split = row.indexOf(row.includes("\t") ? "\t" : "|")
    const question = row.slice(0, split).trim()
    const answer = row.slice(split + 1).trim()
    if (split < 0 || !question || !answer || row.lastIndexOf("\t") > split)
      return { kind: "invalid", line: index + 1 } as const
    cards.push({ question, answer })
  }
  return { kind: "valid", cards } as const
}

export function studyOrder(cards: Card[], shuffle: boolean) {
  if (!shuffle) return cards
  const order = cards.slice()
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j]!, order[i]!]
  }
  return order
}
