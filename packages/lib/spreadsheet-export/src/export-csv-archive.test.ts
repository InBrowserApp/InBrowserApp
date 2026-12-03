import { unzipSync } from "fflate"
import { expect, test } from "vitest"
import { utils, write } from "xlsx"
import { exportCsvArchive } from "./export-csv-archive"
import { readWorkbook } from "./read-workbook"

test("creates one formatted CSV per visible, hidden, and empty worksheet", async () => {
  const book = utils.book_new()
  for (const [name, rows] of [
    [
      "January",
      [
        ["ID", "Description"],
        [12, "A, B"],
      ],
    ],
    ["February", [["ID"], [23]]],
    ["Empty", []],
    ["Reserve", [["ID"], [34]]],
    ["Empty2", []],
  ] as const) {
    utils.book_append_sheet(
      book,
      utils.aoa_to_sheet(rows.map((row) => [...row])),
      name
    )
  }
  book.Sheets.January!.A2!.z = "0000"
  utils.book_set_sheet_visibility(book, "February", 1)
  const bytes: ArrayBuffer = write(book, { type: "array", bookType: "xlsx" })
  const workbook = await readWorkbook({
    file: new File([bytes], "fiscal.xlsx"),
    names: ["Data<", "data>", "Data_ (2)", "NUL", ".."],
  })
  const result = await exportCsvArchive(workbook, new AbortController().signal)
  const archive = unzipSync(new Uint8Array(await result.blob.arrayBuffer()))
  expect(result.filename).toBe("fiscal-csv.zip")
  expect(result.blob.type).toBe("application/zip")
  expect(result.missingCached).toBe(0)
  expect(Object.keys(archive)).toEqual([
    "Data_.csv",
    "data_ (3).csv",
    "Data_ (2).csv",
    "_NUL.csv",
    "Sheet.csv",
  ])
  const csv = (name: string) => new TextDecoder().decode(archive[name]!)
  expect(csv("Data_.csv")).toBe('ID,Description\r\n0012,"A, B"\r\n')
  expect(csv("data_ (3).csv")).toBe("ID\r\n23\r\n")
  expect(csv("Data_ (2).csv")).toBe("")
  expect(csv("_NUL.csv")).toBe("ID\r\n34\r\n")
  expect(csv("Sheet.csv")).toBe("")
  await expect(
    exportCsvArchive(workbook, AbortSignal.abort(new Error("closed")))
  ).rejects.toThrow("closed")
})

test("rejects a workbook beyond the ZIP entry limit before producing an incomplete archive", async () => {
  const book = utils.book_new()
  const sheets = Array.from({ length: 65_536 }, (_, index) => ({
    name: String(index),
    range: "",
    hidden: false,
  }))
  await expect(
    exportCsvArchive(
      { book, sheets, filename: "large.xlsx" },
      new AbortController().signal
    )
  ).rejects.toThrow("ZIP entry count")
})
