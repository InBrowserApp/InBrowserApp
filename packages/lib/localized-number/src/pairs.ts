import { parseDecimalText } from "./parse"

const delimiter = /[\t;；؛]/

function read(cell: string, lang: string) {
  const raw = cell
    .replace("−", "-")
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  if (/[eE]/.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? parsed.value : null
}

export function parsePairs(text: string, lang: string) {
  if (text.length > 256000) return { error: "limit" } as const
  const pairs: [string, string][] = []
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    // Do not collapse an empty spreadsheet cell into its neighbor.
    if (!line.trim() && !line.includes("\t")) continue
    const cells = (
      delimiter.test(line)
        ? line.split(delimiter, 3)
        : line.trim().split(/[ 　]+/, 3)
    ).map((cell) => cell.trim())
    if (pairs.length === 5000 || cells.some((cell) => cell.length > 32))
      return { error: "limit" } as const
    const invalid = { error: "invalid", row: index + 1 } as const
    if (cells.length !== 2) return invalid
    const before = read(cells[0]!, lang)
    const after = read(cells[1]!, lang)
    if (!before || !after) return invalid
    pairs.push([before, after])
  }
  if (!pairs.length) return { error: "empty" } as const
  return { pairs }
}
