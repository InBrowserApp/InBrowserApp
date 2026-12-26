import { expect, it } from "vitest"
import { utils, read, write, type WorkSheet } from "xlsx"
import { strFromU8, unzipSync, zipSync, strToU8 } from "fflate"
import { load, group, archive, inspect } from "./split"

const grid = utils.aoa_to_sheet
function workbook(sheet: WorkSheet) {
  return new Uint8Array(
    write(
      {
        SheetNames: ["Orders", "Private"],
        Sheets: { Orders: sheet, Private: grid([["other-tab-secret"]]) },
        Workbook: {
          WBProps: { date1904: true },
          Sheets: [
            { name: "Orders", Hidden: 0 },
            { name: "Private", Hidden: 1 },
          ],
        },
      },
      { type: "array", bookType: "xlsx" }
    )
  )
}

it("isolates each group, repeats headers and keeps cached values and formats in original order", async () => {
  const sheet = grid([
    [],
    ["Region", "ID", "ID", null],
    ["East", "001", 0, 5],
    [],
    ["West", "other-row-secret", false, 4],
    ["East", "=literal", true, 9],
    [null, "004"],
  ])
  sheet.B3.l = { Target: "https://example.org/private-link" }
  sheet.D3.f = "2+3"
  sheet.D3.z = "0.00"
  sheet.D6.z = "yyyy-mm-dd"
  sheet["!rows"] = [{}, {}, { hidden: true }]
  const tables = load(workbook(sheet))
  expect(tables).toHaveLength(1)
  const t = tables[0]!
  expect(t.info.columns.map((c) => c.label)).toEqual([
    "A · Region",
    "B · ID",
    "C · ID",
    "D",
  ])
  const groups = group(t, 0)!
  expect(groups.map((g) => g.preview.count)).toEqual([2, 1, 1])
  const files = unzipSync(
    new Uint8Array(await archive(t, groups)!.arrayBuffer())
  )
  expect(Object.keys(files)).toEqual([
    "001-East.xlsx",
    "002-West.xlsx",
    "003-blank.xlsx",
  ])
  const bytes = files["001-East.xlsx"]!
  const result = read(bytes, { type: "array", cellNF: true })
  expect(result.SheetNames).toEqual(["Data"])
  expect(result.Workbook?.WBProps?.date1904).toBe(true)
  const out = result.Sheets.Data!
  expect(
    utils.sheet_to_json(out, { header: 1, raw: true, range: "A1:C3" })
  ).toEqual([
    ["Region", "ID", "ID"],
    ["East", "001", 0],
    ["East", "=literal", true],
  ])
  expect(out.D2.v).toBe(5)
  expect(out.D3.v).toBe(9)
  expect(out.D2.f).toBeUndefined()
  expect(out.D2.z).toBe("0.00")
  expect(out.D3.z).toBe("yyyy-mm-dd")
  expect(out.B2.l).toBeUndefined()
  const contents = Object.values(unzipSync(bytes))
    .map((b) => strFromU8(b))
    .join("")
  expect(contents).not.toMatch(/other-row-secret|other-tab-secret|private-link/)
})

it("separates typed keys, whitespace and filename collisions", () => {
  const sheet = grid([
    [1, "id"],
    [1, "a"],
    ["1", "b"],
    ["A/B", "c"],
    ["A:B", "d"],
    ["a:b", "e"],
    ["a:b ", "f"],
    [null, "g"],
    ["blank", "h"],
    [false, "i"],
  ])
  sheet.A2.z = "000"
  const t = load(workbook(sheet))[0]!
  const names = group(t, 0)!.map((g) => g.preview.filename)
  expect(names).toEqual([
    "001-001.xlsx",
    "002-1.xlsx",
    "003-A_B.xlsx",
    "004-A_B.xlsx",
    "005-a_b.xlsx",
    "006-a_b.xlsx",
    "007-blank.xlsx",
    "008-blank.xlsx",
    "009-FALSE.xlsx",
  ])
})

it("flags unsupported sheets, invalid files and excessive group counts", () => {
  const s = grid([["name"], ["x"]])
  s["!merges"] = [utils.decode_range("A1:B1")]
  expect(load(workbook(s))[0]!.info.issue).toBe("merged")
  expect(load(workbook(grid([["name"]])))[0]!.info.issue).toBe("empty")
  const f = grid([["price"], [3]])
  f.A2 = { t: "n", f: "1+2" }
  expect(load(workbook(f))[0]!.info.issue).toBe("missing")
  expect(() => load(new Uint8Array([0]))).toThrow("invalid")
  const t = load(
    workbook(grid([["n"], ...Array.from({ length: 501 }, (_, i) => [i])]))
  )[0]!
  expect(group(t, 0)).toBeUndefined()
})
it("bounds sheet size, repeated headers, inline strings and decompression", () => {
  const bytes = workbook(grid([["Region"], ["A"]]))
  const view = new DataView(bytes.buffer)
  view.setUint32(
    view.getUint32(bytes.length - 6, true) + 24,
    101 * 1024 * 1024,
    true
  )
  expect(() => load(bytes)).toThrow("too large")
  expect(() => inspect("Bad", { XFE1: { t: "n", v: 1 } }, 0, false)).toThrow(
    "unsupported"
  )
  const formats = grid(Array.from({ length: 333 }, (_, i) => [i]))
  for (let i = 1; i <= 333; i++) formats["A" + i].z = '0"' + i + '"'
  expect(inspect("Formats", formats, 0, false).info.issue).toBe("formats")
  const t = inspect("Table", grid([["h"], [1]]), 0, false)
  const groups = group(t, 0)!
  groups[0]!.rows = Array(600).fill(t.rows[1])
  t.rows[1]!.get(0)!.v = "x".repeat(30000)
  expect(archive(t, groups)).toBeUndefined()
  t.rows[1]!.get(0)!.v = 1
  t.info.columns[0]!.index = 16383
  expect(archive(t, groups)).toBeUndefined()
})
it("shows a stored number even if a custom format suppresses it", () => {
  const s = grid([["n"], [3]])
  s.A2.z = ";;;"
  expect(group(inspect("Hidden", s, 0, false), 0)![0]!.preview.value).toBe("3")
})

it("distinguishes text, surrounding spaces and formatted numbers in the preview", () => {
  const s = grid([["key"], ["1"], [1], [" "], [1.001], [1.002], ['"1"']])
  s.A5.z = "0.00"
  s.A6.z = "0.00"
  expect(
    group(inspect("Groups", s, 0, false), 0)!.map((g) => g.preview.value)
  ).toEqual([
    '"1"',
    "1",
    '" "',
    "1.00 (1.001)",
    "1.00 (1.002)",
    JSON.stringify('"1"'),
  ])
})

it("keeps newer Excel errors separate from matching text before exporting their saved labels", async () => {
  const files = unzipSync(
    workbook(grid([["key"], ["#SPILL!"], ["#SPILL!"], ["#CALC!"]]))
  )
  const path = "xl/worksheets/sheet1.xml"
  files[path] = strToU8(
    strFromU8(files[path]!).replace(/(<c r="A[24]"[^>]*t=")str"/g, '$1e"')
  )
  const table = load(zipSync(files))[0]!
  const groups = group(table, 0)!
  expect(groups.map((g) => g.preview.value)).toEqual([
    "#SPILL!",
    '"#SPILL!"',
    "#CALC!",
  ])
  const output = unzipSync(
    new Uint8Array(await archive(table, groups)!.arrayBuffer())
  )
  const sheet = read(output[groups[0]!.preview.filename]!, { type: "array" })
    .Sheets.Data!
  expect(sheet.A2).toMatchObject({ t: "s", v: "#SPILL!" })
})
