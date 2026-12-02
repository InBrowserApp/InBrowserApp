const formats = {
  csv: "text/csv;charset=utf-8",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}

function excelValue(value: string) {
  if (
    !/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value) ||
    value.replace(/[.-]/g, "").length > 15
  ) {
    return value
  }
  const fraction = value.split(".")[1]
  const number = Number(value)
  return fraction
    ? { t: "n" as const, v: number, z: "0." + "0".repeat(fraction.length) }
    : number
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
              /^[=+@-]/.test(value) &&
              value !== "-" &&
              !/^[-+](?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(value)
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
    utils.aoa_to_sheet(rows.map((row) => row.map(excelValue))),
    "Table"
  )
  return new Blob([write(workbook, { type: "array", bookType: "xlsx" })], {
    type: formats.xlsx,
  })
}
