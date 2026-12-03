import { expect, it } from "vitest"
import { read } from "xlsx"
import { makeWorkbook } from "./workbook"

it("writes values, numeric formatting, identifiers, blanks and literal text", async () => {
  const blob = makeWorkbook([
    ["Item", "Code", "Quantity", "Price", "Long ID", "Note"],
    ["Lamp", "00123", "2", "45.00", "1234567890123456", "=1+1"],
    ["", "", "-2", "8.4", "", "Quoted text"],
  ])
  const sheet = read(await blob.arrayBuffer(), { cellNF: true }).Sheets.Table!
  expect(sheet["!ref"]).toBe("A1:F3")
  expect(sheet.A3).toMatchObject({ t: "s", v: "" })
  expect(sheet.B2).toMatchObject({ t: "s", v: "00123" })
  expect(sheet.C2).toMatchObject({ t: "n", v: 2 })
  expect(sheet.C3).toMatchObject({ t: "n", v: -2 })
  expect(sheet.D2).toMatchObject({ t: "n", v: 45, z: "0.00" })
  expect(sheet.E2).toMatchObject({ t: "s", v: "1234567890123456" })
  expect(sheet.F2).toMatchObject({ t: "s", v: "=1+1" })
  expect(sheet.F2!.f).toBeUndefined()
})
