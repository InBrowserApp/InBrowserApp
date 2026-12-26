import { writeCsv } from "@workspace/record-csv"

export const rowLimit = 50_000
export const previewLimit = 100
const characterLimit = 4_000_000

function previewItem(item: string) {
  if (item.length <= 256) return item
  // Avoid ending the preview on the first half of a surrogate pair.
  return item.slice(0, 256).replace(/[\uD800-\uDBFF]$/, "") + "…"
}

// Spreadsheets may also split fields at semicolons or tabs on import.
function csvItem(item: string) {
  return item.replace(
    /(^|[;\t])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}

export function combine(inputs: string[], separator: string) {
  const lists = inputs.map((text) => [
    ...new Set(
      text
        .split(/\r\n?|\n/)
        .map((line) => line.trim())
        .filter(Boolean)
    ),
  ])
  const count = lists.reduce((total, list) => total * BigInt(list.length), 1n)
  if (!count) return null

  const size = Number(count)
  // Decode row indices from right to left, so the last list changes fastest.
  function* rows(n: number, columns = lists) {
    for (let index = 0; index < n; index++) {
      const row = Array<string>(columns.length)
      let position = index
      for (let i = columns.length - 1; i >= 0; i--) {
        const list = columns[i]!
        row[i] = list[position % list.length]!
        position = Math.floor(position / list.length)
      }
      yield row
    }
  }

  const preview = Array.from(rows(Math.min(size, previewLimit)), (row) =>
    row.map(previewItem).join(separator)
  ).join("\n")
  if (size > rowLimit) return { count, preview }

  // Each item occurs equally often. Only the clipboard includes text separators.
  const baseLength = lists.reduce(
    (length, list) =>
      length +
      list.reduce((sum, item) => sum + item.length, 0) * (size / list.length),
    size - 1
  )
  if (baseLength > characterLimit) return { count, preview }
  const joinedLength = baseLength + size * (lists.length - 1) * separator.length
  return {
    count,
    preview,
    text:
      joinedLength > characterLimit
        ? undefined
        : () => Array.from(rows(size), (row) => row.join(separator)).join("\n"),
    csv(headers: string[]) {
      const safe = lists.map((list) => list.map(csvItem))
      return writeCsv(headers, Array.from(rows(size, safe)))
    },
  }
}
