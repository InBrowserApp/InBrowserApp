import { expect, test } from "vitest"
import { read, utils } from "xlsx"
import type { FormFields, WorkbookRow } from "../types"
import { exportWorkbook, fitsExcel, formColumns } from "./workbook"

const rows: WorkbookRow[] = [
  {
    id: 1,
    name: "first.pdf",
    fields: new Map<string, string | boolean>([
      ["Source file", "Original label"],
      ["ID", "00124"],
      ["Approved", false],
      ["__proto__", "=1+2"],
    ]),
  },
  {
    id: 2,
    name: "second.pdf",
    fields: new Map<string, string | boolean>([
      ["Approved", true],
      ["ID", "00456"],
      ["Extras", "A\nB"],
    ]),
  },
]

test("aligns exact field names and exports text, Booleans, and missing cells to XLSX", async () => {
  const columns = formColumns(rows, "Source file")
  expect(columns).toEqual({
    source: "Source file (2)",
    fields: ["Source file", "ID", "Approved", "__proto__", "Extras"],
  })
  expect(fitsExcel(rows, columns)).toBe(true)
  const blob = await exportWorkbook(rows, columns)
  const workbook = read(await blob.arrayBuffer(), { type: "array" })
  const sheet = workbook.Sheets.Responses!
  expect(utils.sheet_to_json(sheet, { header: 1, defval: null })).toEqual([
    ["Source file (2)", "Source file", "ID", "Approved", "__proto__", "Extras"],
    ["first.pdf", "Original label", "00124", false, "=1+2", null],
    ["second.pdf", null, "00456", true, null, "A\nB"],
  ])
  expect(sheet.E2).toMatchObject({ t: "s", v: "=1+2" })
  expect(sheet.E2.f).toBeUndefined()
})

test("only rejects values outside Excel's row, column, or cell limits", () => {
  const wide = Array<string>(16_384).fill("field")
  const tall = Array<WorkbookRow>(1_048_576)
  const tooLong = "a".repeat(32_768)
  const fields: FormFields = new Map([["A", tooLong]])
  expect(fitsExcel(rows, { source: "File", fields: wide })).toBe(false)
  expect(fitsExcel(tall, { source: "File", fields: [] })).toBe(false)
  expect(fitsExcel(rows, { source: tooLong, fields: [] })).toBe(false)
  expect(fitsExcel(rows, { source: "File", fields: [tooLong] })).toBe(false)
  expect(
    fitsExcel([{ id: 1, name: tooLong, fields }], {
      source: "File",
      fields: ["A"],
    })
  ).toBe(false)
  expect(
    fitsExcel([{ id: 1, name: "test", fields }], {
      source: "File",
      fields: ["A"],
    })
  ).toBe(false)
})
