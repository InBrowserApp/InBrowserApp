export type CsvLinebreak = "\n" | "\r\n" | "\r"

// Normalize record endings independently of line breaks inside quoted fields.
export function normalizeCsvRecordEndings(
  text: string,
  separators: readonly string[]
) {
  let linebreak: CsvLinebreak | undefined
  let quotedDelimiter: string | undefined
  let quoted = false
  let fieldStart = true
  let start = 0
  let recordStart = 0
  let row = 0
  const blankRows = new Set<number>()
  const chunks: string[] = []
  for (let index = 0; index < text.length; index++) {
    const char = text.charAt(index)
    if (quoted) {
      if (char === '"') {
        if (text[index + 1] === '"') index++
        else {
          quoted = false
          const next = text.charAt(index + 1)
          if (separators.includes(next)) quotedDelimiter ??= next
        }
      }
    } else if (char === '"' && fieldStart) {
      if (index > recordStart) quotedDelimiter ??= text[index - 1]
      quoted = true
      fieldStart = false
    } else if (char === "\r" || char === "\n") {
      const ending =
        char === "\n" ? "\n" : text[index + 1] === "\n" ? "\r\n" : "\r"
      const end = index + ending.length
      linebreak ||= ending
      // Only a physical blank line is empty. A quoted empty field is a record.
      if (recordStart === index) blankRows.add(row)
      row++
      if (ending !== linebreak) {
        chunks.push(text.slice(start, index), linebreak)
        start = end
      }
      recordStart = end
      index = end - 1
      fieldStart = true
    } else {
      fieldStart = separators.includes(char)
    }
  }
  return {
    blankRows,
    quotedDelimiter,
    text: chunks.length ? chunks.join("") + text.slice(start) : text,
    linebreak: linebreak || "\n",
  }
}
