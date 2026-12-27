import { parseCsv } from "./table"

export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
export const limit = 64 * 1024
export function overLimit(text: string) {
  return text.length > limit || new TextEncoder().encode(text).length > limit
}

function read(text: string, separator?: string) {
  const { rows, blankRows, format } = parseCsv(text, "", "utf-8", separator)
  return {
    records: rows.filter((_, i) => !blankRows?.has(i)),
    delimiter: format.delimiter,
  }
}

// Pasted ranges and semicolon-separated measurements can have more decimal
// commas than field separators. Keep quoted fields and sep= directives with
// the normal detector, and always respect the user's explicit choice.
function detect(text: string, delimiter: string) {
  if (delimiter) return read(text, delimiter)
  if (text.includes('"') || /^\uFEFF?sep=/i.test(text)) return read(text)
  const tab = text.includes("\t")
  if (!tab && !(text.includes(";") && text.includes(","))) return read(text)

  const table = read(text, tab ? "\t" : ";")
  const width = table.records[0]?.length
  if (
    !width ||
    width === 1 ||
    !table.records.every((row) => row.length === width)
  )
    return read(text)
  if (
    tab ||
    table.records.every((row) =>
      row.every((value) => /^[+-]?\d+,\d+$/.test(value.trim()))
    )
  )
    return table
  return read(text)
}

export function parse(text: string, delimiter: string) {
  if (overLimit(text)) return { error: "large" } as const
  if (!text.trim() && !text.includes("\t")) return null
  try {
    const { records, delimiter: used } = detect(text, delimiter)
    if (!records.length) return null
    const width = records[0]!.length
    if (width > 50 || width * records.length > 2000)
      return { error: "large" } as const
    const uneven = records.findIndex((row) => row.length !== width)
    if (uneven !== -1) return { error: "uneven", row: uneven + 1 } as const
    return { records, width, delimiter: used } as const
  } catch {
    return { error: "invalid" } as const
  }
}
