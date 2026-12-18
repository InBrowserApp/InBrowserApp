export const styles = {
  classic: { font: "Georgia, serif", color: "#64374a" },
  botanical: { font: "Georgia, serif", color: "#245746" },
  plain: { font: "Arial, sans-serif", color: "#191919" },
}
export type Design = keyof typeof styles
export type Card = {
  name: string
  detail: string
  nameSize: number
  detailSize: number
}
const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u
// Accept escaped spreadsheet quotes but never turn part of a multiline cell into a guest.
function cell(raw: string) {
  const text = raw.trim()
  if (!text.startsWith('"')) return visible.test(text) ? text : ""
  if (!/^"(?:[^"]|"")*"$/.test(text)) return null
  const value = text.slice(1, -1).replaceAll('""', '"').trim()
  return visible.test(value) ? value : ""
}

export function readCards(text: string, design: Design) {
  if (text.length > 50000) return { error: "limit", line: 0 } as const
  const cards: Card[] = []
  const ctx = document.createElement("canvas").getContext("2d")!
  // Measure at a common size and reserve a margin on both sides for print font rounding.
  function size(value: string, font: string, max: number) {
    ctx.font = "100px " + font
    return Math.min(max, 8200 / ctx.measureText(value).width)
  }
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!visible.test(row)) continue
    if (cards.length === 180) return { error: "limit", line: 0 } as const
    const [name = "", detail = "", extra] = row.split(/[|\t]/, 3).map(cell)
    if (!name || detail === null || extra !== undefined)
      return { error: "invalid", line: i + 1 } as const
    const nameSize = size(name, styles[design].font, 9)
    const detailSize = size(detail, "Arial, sans-serif", 5)
    if (nameSize < 4.5 || detailSize < 3.75)
      return { error: "long", line: i + 1 } as const
    cards.push({ name, detail, nameSize, detailSize })
  }
  return { cards }
}
