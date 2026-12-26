import { strFromU8, strToU8, zipSync, unzipSync } from "fflate"
import { expect, it } from "vitest"
import { read, utils, write, type WorkBook, type WorkSheet } from "xlsx"
import { load, combine } from "./combine"
import { layout } from "./layout"

function workbook(sheets: Record<string, WorkSheet>) {
  const book: WorkBook = {
    SheetNames: Object.keys(sheets),
    Sheets: sheets,
    Workbook: {
      WBProps: { date1904: true },
      Sheets: Object.keys(sheets).map((name) => ({
        name,
        Hidden: name === "Private" ? 1 : 0,
      })),
    },
  }
  return new Uint8Array(write(book, { type: "array", bookType: "xlsx" }))
}
const sheet = utils.aoa_to_sheet
it("aligns sparse rows in tab order, ignores hidden tabs and keeps values without formulas or links", async () => {
  const jan = sheet([
    [],
    [" ID ", null, "Cost", "source_sheet"],
    ["001", null, 0, false],
    [],
    ["=literal", null, 42],
  ])
  jan.A3.l = { Target: "https://example.org" }
  jan.C5.f = "21*2"
  jan.C5.z = "0.00"
  const feb = sheet([
    ["Cost", "ID", "id"],
    [3, "002", 1],
  ])
  const data = load(workbook({ Jan: jan, Private: jan, Feb: feb }))
  expect(data.tables.map((t) => t.info.name)).toEqual(["Jan", "Feb"])
  expect(data.tables[0]!.info.sample.get("Cost")).toBe("0")
  const result = combine(data, ["Feb", "Jan"], true)
  if (!result.blob) throw new Error(result.error)
  const book = read(await result.blob.arrayBuffer(), {
    type: "array",
    cellNF: true,
  })
  expect(book.Workbook?.WBProps?.date1904).toBe(true)
  expect(book.SheetNames).toEqual(["Combined"])
  const table = book.Sheets.Combined!
  expect(utils.sheet_to_json(table, { header: 1, defval: null })).toEqual([
    ["source_sheet_2", "ID", "Cost", "source_sheet", "id"],
    ["Jan", "001", 0, false, null],
    ["Jan", "=literal", 42, null, null],
    ["Feb", "002", 3, null, 1],
  ])
  expect(table.B2.l).toBeUndefined()
  expect(table.C3.f).toBeUndefined()
  expect(table.C3.z).toBe("0.00")
})
it("explains unusable sheets and does not include them in the result", () => {
  const merged = sheet([
    ["ID", "Name"],
    [1, "a"],
  ])
  merged["!merges"] = [utils.decode_range("A1:B1")]
  const missing = sheet([["Price"], [1]])
  missing.A2 = { t: "n", f: "1+1" }
  const data = load(
    workbook({
      Duplicate: sheet([
        ["a", " a "],
        [1, 2],
      ]),
      Blank: sheet([
        ["", "b"],
        [2, 3],
      ]),
      Numbers: sheet([[123], [0]]),
      Empty: sheet([["a"]]),
      Merged: merged,
      Missing: missing,
    })
  )
  expect(data.tables.map((t) => t.info.issue)).toEqual([
    "header",
    "header",
    "header",
    "empty",
    "merged",
    "missing",
  ])
  expect(combine(data, ["Merged", "Blank"], false)).toEqual({ error: "limit" })
})
it("limits output area, worksheet bounds and custom formats", () => {
  const large = {
    name: "A",
    headers: ["a", "b", "c", "d", "e", "f"],
    rows: 1000000,
    sample: new Map(),
  }
  expect(layout([large], false).limit).toBe(true)
  expect(layout([{ ...large, rows: 1048576 }], false).limit).toBe(true)
  expect(
    layout(
      [
        {
          ...large,
          headers: Array.from({ length: 16384 }, (_, i) => String(i)),
        },
      ],
      true
    ).limit
  ).toBe(true)
  const table = sheet([["a"], [1]])
  const data = load(workbook({ First: table, Second: table }))
  data.tables[0]!.data = Array.from(
    { length: 333 },
    (_, i) => new Map([[0, { t: "n", v: 1, z: '0"' + i + '"' }]])
  )
  expect(combine(data, ["First", "Second"], false)).toEqual({
    error: "formats",
  })
})
it("rejects oversized archive declarations", () => {
  const bytes = workbook({ A: sheet([["a"], [1]]) })
  const view = new DataView(bytes.buffer)
  view.setUint32(
    view.getUint32(bytes.length - 6, true) + 24,
    101 * 1024 * 1024,
    true
  )
  expect(() => load(bytes)).toThrow("too large")
})

it("handles a blank first sample and refuses cells beyond Excel's row limit", () => {
  const bytes = workbook({ A: sheet([["ID", "Qty"], [1], [2, 3]]) })
  const data = load(bytes)
  expect(data.tables[0]!.info.sample.has("Qty")).toBe(false)
  const parts = unzipSync(bytes)
  const path = "xl/worksheets/sheet1.xml"
  parts[path] = strToU8(
    strFromU8(parts[path]!).replace('r="B3"', 'r="B1048577"')
  )
  expect(() => load(zipSync(parts))).toThrow("unsupported")
  expect(() => load(new Uint8Array([1, 2, 3]))).toThrow("invalid")
})

it("previews 1904 dates correctly and preserves native errors and escaped literal text", async () => {
  const source = sheet([
    ["Date", "Error", "_x005F_x0041_", "A"],
    [44200, 0, "_x005F_x0041_", "A"],
  ])
  source.A2.z = "yyyy-mm-dd"
  source.B2 = { t: "e", v: 7, f: "1/0" }
  const data = load(workbook({ Jan: source, Feb: source }))
  const sample = data.tables[0]!.info.sample
  expect(sample.get("Date")).toBe("2025-01-05")
  expect(sample.get("Error")).toBe("#DIV/0!")
  expect(sample.get("_x0041_")).toBe("_x0041_")
  const result = combine(data, ["Jan", "Feb"], false)
  if (!result.blob) throw new Error(result.error)
  const tab = read(await result.blob.arrayBuffer(), { type: "array" }).Sheets
    .Combined!
  expect(tab.B2).toMatchObject({ t: "e", v: 7 })
  expect(tab.C1.v).toBe("_x0041_")
  expect(tab.C2.v).toBe("_x0041_")
  expect(tab.D1.v).toBe("A")
})

it("bounds repeated inline text even when the original shares one string", () => {
  const table = sheet([["ID"], ["x"]])
  const data = load(workbook({ First: table, Second: table }))
  const row = data.tables[0]!.data[0]!
  row.get(0)!.v = "x".repeat(30000)
  data.tables[0]!.data = Array(600).fill(row)
  expect(combine(data, ["First", "Second"], false)).toEqual({ error: "limit" })
})
