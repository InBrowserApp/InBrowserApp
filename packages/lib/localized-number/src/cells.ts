import { parseDecimalText } from "./parse"

const delimiter = /[\t;；؛]/

export function readCell(cell: string, lang: string) {
  const raw = cell
    .replace("−", "-")
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  if (/[eE]/.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? parsed.value : null
}

export function splitCells(line: string, limit: number) {
  return delimiter.test(line)
    ? line.split(delimiter, limit)
    : line.trim().split(/[ 　]+/, limit)
}
