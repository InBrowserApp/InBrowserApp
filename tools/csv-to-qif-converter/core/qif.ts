import { amountString } from "@tool/csv-to-ofx-converter/amount"
import type { StatementOutput } from "@tool/csv-to-ofx-converter/preview"

export type Options = {
  account: "Bank" | "CCard" | "Cash"
  order: "day" | "month"
  memo: number
  category: number
}
type Transaction = NonNullable<
  StatementOutput["result"]
>["transactions"][number]

// A QIF line always starts a field or record. Never allow a CSV cell to start another line.
function text(value: unknown) {
  return String(value ?? "")
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ")
    .trim()
}

export function tableError(table: StatementOutput["table"]) {
  let count = 0
  for (const row of table.entries) {
    if (!row.some((cell) => String(cell).trim())) continue
    if (++count > 50000) return "limit"
    if (row.length !== table.headers.length) return "width"
  }
  return null
}

export function prepare(
  { table, mapping, result, header }: StatementOutput,
  options: Options
) {
  const { account, order, memo, category } = options
  const columns = [
    mapping.date,
    mapping.description,
    memo,
    category,
    ...(mapping.layout === "signed"
      ? [mapping.amount]
      : [mapping.in, mapping.out]),
  ].filter((i) => i >= 0)
  if (new Set(columns).size !== columns.length) return "duplicate"
  if (mapping.layout === "split" && (mapping.in < 0 || mapping.out < 0))
    return "both"
  if (
    category >= 0 &&
    table.entries.some((row) => /[[\]/|]/.test(String(row[category])))
  )
    return "reserved"
  if (!result) return null
  if (result.skipped.length) return "invalid"
  const transactions = result.transactions
  if (!transactions.length) return null
  const type = "!Type:" + account + "\r\n"
  function record({ date, description, amount, row }: Transaction) {
    const [y, m, d] = date.split("-")
    const formatted = order === "day" ? [d, m, y] : [m, d, y]
    const cells = table.entries[row - header - 2]!
    const lines = ["D" + formatted.join("/"), "T" + amountString(amount)]
    for (const [prefix, value] of [
      ["P", description],
      ["M", cells[memo]],
      ["L", cells[category]],
    ] as const) {
      const clean = text(value)
      if (clean) lines.push(prefix + clean)
    }
    return lines.join("\r\n") + "\r\n^\r\n"
  }
  return {
    preview: type + record(transactions[0]!),
    file: () => type + transactions.map(record).join(""),
  }
}
