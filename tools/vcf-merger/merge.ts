import type { Card } from "@workspace/vcard/records"
export { readCards, type Card } from "@workspace/vcard/records"

export type ReadRequest = { id: number; file: File }[]
export type ReadReply = { id: number; cards: Card[] | "unreadable" }

export function mergeCards(cards: readonly Card[], deduplicate: boolean) {
  if (!deduplicate) {
    return { output: cards.map((card) => card.bytes), duplicates: 0 }
  }
  const seen = new Set<string>()
  const output: Blob[] = []
  for (const card of cards) {
    if (seen.has(card.key)) continue
    seen.add(card.key)
    output.push(card.bytes)
  }
  return { output, duplicates: cards.length - output.length }
}
