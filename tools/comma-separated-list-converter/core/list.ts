import Papa from "papaparse"

const delimiters = {
  lines: "\n",
  comma: ",",
  semicolon: ";",
  tab: "\t",
  pipe: "|",
}
export type Separator = keyof typeof delimiters
export const separators = Object.keys(delimiters) as Separator[]

export function formatList(items: string[], to: Separator) {
  if (to === "lines") return items.join("\n")
  if (items.length === 1 && items[0] === "") return '""'
  return Papa.unparse([items], { delimiter: delimiters[to] })
}

// A quoted field may have padding outside its quotes. Preserve it until
// cleanup, and only treat separators outside quotes as field boundaries.
function readList(text: string, delimiter: string) {
  const items: string[] = []
  let start = 0
  let quoted = false
  for (let i = 0; i <= text.length; i++) {
    const char = text[i]
    if (char === '"') quoted = !quoted
    if (i < text.length && (quoted || (char !== delimiter && char !== "\n")))
      continue

    const field = text.slice(start, i)
    if (field.includes('"')) {
      const match = /^(\s*)"((?:[^"]|"")*)"(\s*)$/.exec(field)
      if (!match) return null
      items.push(match[1]! + match[2]!.replaceAll('""', '"') + match[3]!)
    } else {
      items.push(field)
    }
    start = i + 1
  }
  return items
}

export function convertList(
  source: string,
  from: Separator,
  to: Separator,
  trim: boolean,
  skip: boolean
) {
  const text = source.replace(/\r\n?/g, "\n")
  if (!text) return { text: "", count: 0 }
  let items =
    from === "lines" ? text.split("\n") : readList(text, delimiters[from])
  if (!items) return { error: "quotes" } as const
  if (trim) items = items.map((item) => item.trim())
  if (skip) items = items.filter(Boolean)
  if (to === "lines" && items.some((item) => item.includes("\n")))
    return { error: "multiline" } as const
  return { text: formatList(items, to), count: items.length }
}
