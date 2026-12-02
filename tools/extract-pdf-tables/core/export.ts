const formats = {
  csv: "text/csv;charset=utf-8",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}

function numberOrText(value: string) {
  return /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value) &&
    value.replace(/[.-]/g, "").length <= 15
    ? Number(value)
    : value
}

export async function exportTable(
  rows: string[][],
  format: keyof typeof formats
) {
  if (format === "csv") {
    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            // Keep text cells from being interpreted as spreadsheet formulas.
            const cell =
              /^[=+@-]/.test(value) && typeof numberOrText(value) === "string"
                ? "'" + value
                : value
            return /[",\r\n]/.test(cell)
              ? '"' + cell.replaceAll('"', '""') + '"'
              : cell
          })
          .join(",")
      )
      .join("\r\n")
    return new Blob(["\ufeff", csv, "\r\n"], { type: formats.csv })
  }

  const { utils, write } = await import("xlsx")
  const workbook = utils.book_new()
  utils.book_append_sheet(
    workbook,
    utils.aoa_to_sheet(rows.map((row) => row.map(numberOrText))),
    "Table"
  )
  return new Blob([write(workbook, { type: "array", bookType: "xlsx" })], {
    type: formats.xlsx,
  })
}
