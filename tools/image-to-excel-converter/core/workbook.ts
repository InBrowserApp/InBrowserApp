import { utils } from "xlsx"

import { writeXlsx } from "@workspace/spreadsheet-conversion"

function excelValue(value: string) {
  if (
    !/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value) ||
    value.replace(/[.-]/g, "").length > 15
  )
    return value

  const fraction = value.split(".")[1]
  const number = Number(value)
  return fraction
    ? { t: "n" as const, v: number, z: "0." + "0".repeat(fraction.length) }
    : number
}

export function makeWorkbook(rows: string[][]) {
  const book = utils.book_new()
  const sheet = utils.aoa_to_sheet(rows.map((row) => row.map(excelValue)))
  const colWidths = rows[0]!.map((_, index) =>
    rows.reduce(
      (width, row) => Math.max(width, Math.min(42, row[index]!.length + 2)),
      10
    )
  )
  sheet["!cols"] = colWidths.map((wch) => ({ wch }))
  utils.book_append_sheet(book, sheet, "Table")
  return new Blob([writeXlsx(book)], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  })
}
