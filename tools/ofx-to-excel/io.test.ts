import { expect, it } from "vitest"
import { read } from "xlsx"
import { parseStatement } from "./core/statement"
import { csvBlob, excelBlob } from "./export"
import { example } from "./example"
import m from "./messages/en.json"
import { readStatement } from "./read"

it("exports filterable Excel and UTF-8 CSV with typed numbers and text references", async () => {
  const { transactions } = parseStatement(example)
  const special = {
    ...transactions[0]!,
    description: "=a formula-like value",
    date: "2026-02-30",
    amount: "123456789012345.67",
  }
  const rows = [...transactions, special]
  const workbook = read(await (await excelBlob(rows, m)).arrayBuffer(), {
    cellDates: true,
  })
  const sheet = workbook.Sheets[workbook.SheetNames[0]!]!
  expect(sheet["!autofilter"]).toEqual({ ref: "A1:K6" })
  expect(sheet.A2).toMatchObject({ t: "d", v: new Date("2026-11-03") })
  expect(sheet.C2).toMatchObject({ t: "n", v: -42.8 })
  expect(sheet.E2).toMatchObject({ t: "s", v: "008412" })
  expect(sheet.K2).toMatchObject({ t: "s", v: "001" })
  expect(sheet.B6).toMatchObject({ t: "s", v: "=a formula-like value" })
  expect(sheet.A6).toMatchObject({ t: "s", v: "2026-02-30" })
  expect(sheet.C6).toMatchObject({ t: "s", v: "123456789012345.67" })
  const csv = await csvBlob(rows, m).text()
  expect(csv).toContain(
    "2026-11-03,Market Street Grocery,-42.80,USD,008412,012345678,,CHECKING,DEBIT,,001"
  )
  expect(csv).toContain("'=a formula-like value")
})

it("recognizes UTF-8, Windows-1252 OFX, and BOM-marked UTF-16", async () => {
  const localized = example.replace("Market Street Grocery", "Café")
  const latin = Uint8Array.from(localized, (character) =>
    character.charCodeAt(0)
  )
  const utf8 = localized.replace("CHARSET:1252", "CHARSET:65001")
  const utf16 = Uint8Array.from([
    255,
    254,
    ...Array.from(localized).flatMap((character) => [
      character.charCodeAt(0),
      0,
    ]),
  ])
  for (const input of [latin.buffer, utf8, utf16.buffer]) {
    const result = await readStatement(new File([input], "statement.qfx"))
    expect(result.transactions[0]?.description).toBe("Café")
  }
})
