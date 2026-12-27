// Count Unicode code points without allocating a second copy of a large paste.
function tooLong(value: string, limit: number) {
  if (value.length <= limit) return false
  let count = 0
  for (const _ of value) {
    if (++count > limit) return true
  }
  return false
}

function lines(text: string) {
  // A terminal newline ends a row. Only subsequent newlines add blank rows.
  if (!text) return []
  if (tooLong(text, 1_000_000)) return
  const rows = text.replace(/(?:\r\n?|\n)$/, "").split(/\r\n?|\n/, 100_001)
  return rows.length <= 100_000 ? rows : undefined
}

export function merge(first: string, second: string, separator: string) {
  const a = lines(first)
  const b = lines(second)
  const limit = !a || !b || tooLong(separator, 32)
  let text = ""
  if (!limit && a.length && b.length) {
    const rows = Array.from(
      { length: Math.max(a.length, b.length) },
      (_, i) => (a[i] ?? "") + separator + (b[i] ?? "")
    )
    // An empty last row needs its own terminator to survive a round trip.
    if (!rows.at(-1)) rows.push("")
    text = rows.join("\n")
  }
  return { first: a?.length, second: b?.length, limit, text }
}
