export type Entry = { name: string; value: string }
export type Format = "png" | "svg"
export type Batch =
  | Entry[]
  | { error: "columns" | "long" | "limit"; line: number }

const encoder = new TextEncoder()

export function parseBatch(text: string): Batch {
  const entries: Entry[] = []
  for (const [index, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    const line = index + 1
    if (entries.length === 500) return { error: "limit", line }
    const columns = row.split("\t")
    const value = columns.at(-1)!
    if (columns.length > 2 || !value.trim()) return { error: "columns", line }
    // Version 40 at level M has room for 2,331 bytes in byte mode.
    if (encoder.encode(value).length > 2331) return { error: "long", line }
    const label = columns.length === 2 ? columns[0]!.trim() : ""
    const safe = Array.from(label.normalize())
      .slice(0, 50)
      .join("")
      .replace(/[^\p{L}\p{M}\p{N} ._-]/gu, "_")
      .replace(/[. ]+$/, "")
    const number = String(entries.length + 1).padStart(3, "0")
    entries.push({ name: safe ? number + "-" + safe : number, value })
  }
  return entries
}
