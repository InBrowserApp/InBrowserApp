import { expect, test } from "vitest"
import { read, utils } from "xlsx"
import { exportTable } from "./export"

test("writes a spreadsheet-safe, quoted UTF-8 CSV", async () => {
  const blob = await exportTable(
    [
      ["部門", "Name, Inc.", 'Clause "a"', "line\nnext", ""],
      ["=A1", "-12.50", "00018", "+SUM(B1)", "@handle"],
      ["-1,234.56", "-", "+42.00", "+44 20 7000 0000", ""],
    ],
    "csv"
  )
  expect(blob.type).toBe("text/csv;charset=utf-8")
  expect(
    new TextDecoder("utf-8", { ignoreBOM: true }).decode(
      await blob.arrayBuffer()
    )
  ).toBe(
    '\ufeff部門,"Name, Inc.","Clause ""a""","line\nnext",\r\n\'=A1,-12.50,00018,\'+SUM(B1),\'@handle\r\n"-1,234.56",-,+42.00,\'+44 20 7000 0000,\r\n'
  )
})

test("writes real Excel cells without losing leading zeros, long IDs or Unicode text", async () => {
  const blob = await exportTable(
    [
      ["项目", "Qty", "Code", "Reference", "Formula-like text"],
      ["取扱説明書", "-12.50", "00018", "12345678901234567", "=A1"],
      ["Case", "2", "", "", ""],
    ],
    "xlsx"
  )
  const workbook = read(await blob.arrayBuffer())
  const sheet = workbook.Sheets.Table!
  expect(utils.sheet_to_json(sheet, { header: 1, raw: true })).toEqual([
    ["项目", "Qty", "Code", "Reference", "Formula-like text"],
    ["取扱説明書", -12.5, "00018", "12345678901234567", "=A1"],
    ["Case", 2, "", "", ""],
  ])
  expect(sheet.B2.w).toBe("-12.50")
})
