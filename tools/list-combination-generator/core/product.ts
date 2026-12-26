import { writeCsv } from "@workspace/record-csv"

export const rowLimit = 50_000
export const previewLimit = 100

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

  // Each item appears equally often. Check joined length without building the product.
  const size = Number(count)
  const limited =
    count > rowLimit ||
    lists.reduce(
      (length, list) =>
        length +
        list.reduce((sum, item) => sum + item.length, 0) * (size / list.length),
      size * ((lists.length - 1) * separator.length + 1) - 1
    ) > 4_000_000

  // Decode row indices from right to left, so the last list changes fastest.
  function rows(n: number) {
    return Array.from({ length: n }, (_, index) => {
      const row = Array<string>(lists.length)
      for (let i = lists.length - 1; i >= 0; i--) {
        const list = lists[i]!
        row[i] = list[index % list.length]!
        index = Math.floor(index / list.length)
      }
      return row
    })
  }

  const preview = rows(Math.min(size, previewLimit))
    .map((row) =>
      row
        .map((item) =>
          limited && item.length > 256 ? item.slice(0, 256) + "…" : item
        )
        .join(separator)
    )
    .join("\n")
  return {
    count,
    preview,
    output: limited
      ? null
      : {
          text: () =>
            rows(size)
              .map((row) => row.join(separator))
              .join("\n"),
          csv: (headers: string[]) => writeCsv(headers, rows(size), /^[=+@-]/),
        },
  }
}
