import { expect, test } from "vitest"
import { utils, write } from "xlsx"
import { unzipSync, zipSync, strToU8, strFromU8 } from "fflate"
import { readWorkbookFile } from "./read-workbook"

function workbook() {
  const book = utils.book_new()
  utils.book_append_sheet(
    book,
    utils.aoa_to_sheet([
      [1, 2, 3],
      [3, 4],
    ]),
    "Budget"
  )
  const files = unzipSync(
    new Uint8Array(write(book, { type: "array", bookType: "xlsx" }))
  )
  const path = "xl/worksheets/sheet1.xml"
  files[path] = strToU8(
    strFromU8(files[path]!).replace(
      /<sheetData>.*?<\/sheetData>/s,
      `<sheetData>
    <row r="1"><c r="B1"><f t="shared" ref="B1:C2" si="0">IF(A1="Q1""Q2",'Q1''Q2'!$A1,Table1[[#This Row],[Q1]]+C$1)+SUM(A:A,$A:B,1:1,$2:3)</f><v>1</v></c><c r="C1"><f t="shared" si="0"/><v>3</v></c></row>
    <row r="2"><c r="B2"><f t="shared" si="0"/><v>2</v></c><c r="C2"><f t="shared" si="0"/><v>3</v></c></row>
  </sheetData>`
    )
  )
  return new File([new Uint8Array(zipSync(files))], "shared.xlsx")
}

test("shifts shared Excel references without changing quoted text, worksheet names or table columns", async () => {
  const book = await readWorkbookFile(workbook(), true)
  expect(book.Sheets.Budget!.C2.f).toBe(
    `IF(B2="Q1""Q2",'Q1''Q2'!$A2,Table1[[#This Row],[Q1]]+D$1)+SUM(B:B,$A:C,2:2,$2:4)`
  )
  expect(book.Sheets.Budget!.B2.f).toBe(
    `IF(A2="Q1""Q2",'Q1''Q2'!$A2,Table1[[#This Row],[Q1]]+C$1)+SUM(A:A,$A:B,2:2,$2:4)`
  )
})

test("checks expanded workbook size before reading worksheets", async () => {
  await expect(readWorkbookFile(workbook(), true, 100)).rejects.toThrow(
    "resource"
  )
})
