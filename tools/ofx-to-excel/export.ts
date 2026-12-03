import { writeCsv } from "@workspace/record-csv"
import type { Transaction } from "./core/statement"
import type { Messages } from "./types"

const columns = [
  ["date", 16],
  ["description", 35],
  ["amount", 16],
  ["currency", 12],
  ["account", 22],
  ["bank", 15],
  ["branch", 15],
  ["accountType", 20],
  ["type", 20],
  ["memo", 40],
  ["reference", 24],
] as const

export function csvBlob(transactions: Transaction[], messages: Messages) {
  const text = writeCsv(
    columns.map(([key]) => messages[key]),
    transactions.map((row) => columns.map(([key]) => row[key]))
  )
  return new Blob(["\uFEFF", text], { type: "text/csv;charset=utf-8" })
}

export async function excelBlob(
  transactions: Transaction[],
  messages: Messages
) {
  const { utils, write } = await import("xlsx")
  const rows = transactions.map((row) =>
    columns.map(([key]) => {
      const value = row[key]
      if (key === "date" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const timestamp = Date.parse(value)
        if (
          Number.isFinite(timestamp) &&
          new Date(timestamp).toISOString().slice(0, 10) === value
        ) {
          return new Date(timestamp)
        }
      }
      if (
        key === "amount" &&
        /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) &&
        value.replace(/[^0-9]/g, "").length <= 15
      ) {
        return Number(value)
      }
      return value
    })
  )
  const book = utils.book_new()
  const sheet = utils.aoa_to_sheet(
    [columns.map(([key]) => messages[key]), ...rows],
    { dateNF: "yyyy-mm-dd", UTC: true }
  )
  sheet["!autofilter"] = { ref: sheet["!ref"]! }
  sheet["!cols"] = columns.map(([, wch]) => ({ wch }))
  utils.book_append_sheet(
    book,
    sheet,
    messages.transactions.replace(/[\\/:*?[\]]/g, " ").slice(0, 31)
  )
  const content: ArrayBuffer = write(book, {
    type: "array",
    bookType: "xlsx",
    compression: true,
  })
  return new Blob([content], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  })
}
