export function readWords(text: string, practice: boolean) {
  const words: { text: string; size: number }[] = []
  if (text.length > 5000) return { error: "limit", line: 0 } as const
  const ctx = practice
    ? document.createElement("canvas").getContext("2d")
    : undefined
  if (ctx) ctx.font = "100px Arial, sans-serif"
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    const value = row.trim().replace(/\t+/g, " ")
    if (!/[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(value)) continue
    if (words.length === 100) return { error: "limit", line: 0 } as const
    // Fit the model into 25% of the sheet, leaving room for padding and font rounding.
    const size = ctx ? Math.min(3.3, 2200 / ctx.measureText(value).width) : 3.3
    if (size < 2) return { error: "long", line: i + 1 } as const
    words.push({ text: value, size })
  }
  return { words }
}
