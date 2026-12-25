export type Part = { text: string; size: number }
export type Unit = "visible" | "utf16"
type Issue = "tooLong" | "tooSmall" | "tooMany" | "invalid"

export function splitText(
  text: string,
  raw: string,
  unit: Unit,
  words: boolean
): Part[] | Issue {
  const digits = raw
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) =>
      String(
        "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(
          d
        ) % 10
      )
    )
  const limit = Number(digits)
  if (!/^\d+$/.test(digits) || limit < 1 || limit > 200000) return "invalid"
  if (text.length > 200000) return "tooLong"
  const parts: Part[] = []
  let start = 0,
    size = 0
  let gap = 0,
    gapSize = 0
  let hasWord = false
  for (const { segment, index } of new Intl.Segmenter().segment(text)) {
    const length = unit === "visible" ? 1 : segment.length
    if (length > limit) return "tooSmall"
    const space = /^\s/u.test(segment)
    if (size + length > limit) {
      // Keep whitespace with the preceding word, and carry the unfinished word forward.
      const rewind =
        words && gap > start && !space && size - gapSize + length <= limit
      const stop = rewind ? gap : index
      const used = rewind ? gapSize : size
      parts.push({ text: text.slice(start, stop), size: used })
      if (parts.length >= 1000) return "tooMany"
      start = stop
      size -= used
      hasWord = size > 0
    }
    size += length
    if (!space) hasWord = true
    else if (hasWord) {
      gap = index + segment.length
      gapSize = size
    }
  }
  if (size) parts.push({ text: text.slice(start), size })
  return parts
}
