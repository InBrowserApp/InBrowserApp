export type Card = { front: string; back: string }
export const perSheet = 8
const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u

export function parseCards(text: string) {
  if (text.length > 50000) return { error: "limit" } as const
  const cards: Card[] = []
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (cards.length === 200) return { error: "limit" } as const
    // Tabs take priority so a spreadsheet cell can contain a vertical bar.
    const split = row.indexOf(row.includes("\t") ? "\t" : "|")
    const front = row.slice(0, split).trim()
    const back = row.slice(split + 1).trim()
    if (
      split < 0 ||
      row.lastIndexOf("\t") > split ||
      !visible.test(front) ||
      !visible.test(back)
    )
      return { error: "invalid", line: i + 1 } as const
    if (Array.from(front).length > 100 || Array.from(back).length > 100)
      return { error: "long", line: i + 1 } as const
    cards.push({ front, back })
  }
  return { cards }
}
