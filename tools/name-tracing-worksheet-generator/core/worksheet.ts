export const font = '"Tracing Playpen", sans-serif'
export type Page = { name: string; size: number }
const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u

export function prepare(names: string) {
  if (names.length > 5000) return { error: "limit" } as const
  const ctx = document.createElement("canvas").getContext("2d")!
  ctx.font = "100px " + font
  const pages: Page[] = []
  for (const [i, row] of names.split(/\r\n?|\n/).entries()) {
    if (!visible.test(row)) continue
    if (pages.length === 50) return { error: "limit" } as const
    const line = i + 1
    const name = row.trim()
    if (row.includes("\t") || name.startsWith('"'))
      return { error: "invalid", line } as const
    // The baseline leaves 94 units above and 36 below in each 130-unit row.
    const box = ctx.measureText(name)
    const size = Math.min(
      80,
      70000 / box.width,
      8900 / Math.max(1, box.actualBoundingBoxAscent),
      3200 / Math.max(1, box.actualBoundingBoxDescent)
    )
    if (size < 42) return { error: "long", line } as const
    pages.push({ name, size })
  }
  return { pages }
}
