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

export function convertList(
  source: string,
  from: Separator,
  to: Separator,
  trim: boolean,
  skip: boolean
) {
  const text = source.replace(/\r\n?/g, "\n")
  let items: string[]
  if (!text) items = []
  else if (from === "lines") items = text.split("\n")
  else {
    const delimiter = delimiters[from]
    // Papa requires an opening quote immediately after the separator.
    // Skip quoted spans so commas and spaces inside values stay literal.
    const input =
      trim && text.includes(' "')
        ? text.replace(/"[^"]*"| +/g, (part, i: number) =>
            part.startsWith(" ") &&
            text[i + part.length] === '"' &&
            (i === 0 || text[i - 1] === delimiter || text[i - 1] === "\n")
              ? ""
              : part
          )
        : text
    const { data, errors } = Papa.parse<string[]>(input, {
      delimiter,
      newline: "\n",
    })
    if (errors.length) return { error: "quotes" } as const
    items = data.flat()
  }
  if (trim) items = items.map((item) => item.trim())
  if (skip) items = items.filter(Boolean)
  if (to === "lines" && items.some((item) => item.includes("\n")))
    return { error: "multiline" } as const
  return { text: formatList(items, to), count: items.length }
}
