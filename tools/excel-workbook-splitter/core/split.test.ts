import { readFileSync } from "node:fs"
import { expect, it } from "vitest"
import { read, utils, write } from "xlsx"
import { unzipSync, strFromU8, zipSync, strToU8 } from "fflate"
import { openWorkbook, split } from "./split"

const fixture = (name = "typed") =>
  openWorkbook(
    new Uint8Array(
      readFileSync("tools/xlsx-to-ods-converter/fixtures/" + name + ".xlsx")
    )
  )
const workbook = (bytes: Uint8Array) =>
  read(bytes, { type: "array", cellNF: true, cellStyles: true })

it("reports missing results per sheet and writes separate value-only files without other sheets' data", async () => {
  const { book, sheets } = fixture()
  expect(sheets.map((s) => [s.name, s.hidden, s.missing])).toEqual([
    ["Data 中文", 0, 1],
    ["Empty", 0, 0],
    ["Hidden", 1, 0],
    ["Very hidden", 2, 0],
  ])
  const { blob, filename } = split(book, "book.XLSX", ["Data 中文", "Empty"])
  expect(filename).toBe("book-sheets.zip")
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(Object.keys(files)).toEqual(["Data 中文.xlsx", "Empty.xlsx"])
  const data = files["Data 中文.xlsx"]!
  const xml = Object.values(unzipSync(data))
    .map((bytes) => strFromU8(bytes))
    .join("")
  expect(xml).not.toMatch(/hidden value|never-fetch|cached text.*SUM|<f[ >]/)
  const result = workbook(data)
  expect(result.SheetNames).toEqual(["Data 中文"])
  const sheet = result.Sheets["Data 中文"]!
  expect(sheet.A2).toMatchObject({ t: "s", v: "=literal" })
  expect(sheet.B1.v).toBe("00123")
  expect(sheet.D2.z).toBe("0.0%")
  expect(sheet.A4.v).toBe(44)
  expect(sheet.B4.v).toBe(true)
  expect(sheet.C4.v).toBe("cached text")
  expect(sheet.D4?.v).toBeUndefined()
  expect(sheet.E4.v).toBe("#DIV/0!")
  expect(sheet["!merges"]).toEqual([utils.decode_range("A5:B5")])
  expect(workbook(files["Empty.xlsx"]!).SheetNames).toEqual(["Empty"])
})
it("makes an explicitly selected hidden sheet visible, with zero values intact", async () => {
  const { blob, filename } = split(fixture().book, "book.xlsx", ["Very hidden"])
  expect(filename).toBe("Very hidden.xlsx")
  const book = workbook(new Uint8Array(await blob.arrayBuffer()))
  expect(book.Workbook?.Sheets?.[0]?.Hidden).toBe(0)
  expect(book.Sheets["Very hidden"]!.A1.v).toBe(0)
})
it("keeps the 1904 epoch, sparse values and the last Excel address", async () => {
  for (const source of ["epoch-1904", "sparse"]) {
    const { book } = fixture(source)
    const { blob } = split(book, "source.xlsx", book.SheetNames)
    const result = workbook(new Uint8Array(await blob.arrayBuffer()))
    if (source === "sparse")
      expect(result.Sheets.Sparse!.XFD1048576.v).toBe("Last cell")
    else {
      expect(result.Workbook?.WBProps?.date1904).toBe(true)
      expect(result.Sheets["Epoch 1904"]!.A1.v).toBe(0)
    }
  }
})
it("keeps cross-sheet results and row visibility and disambiguates filenames", async () => {
  const original = utils.book_new()
  const s = utils.aoa_to_sheet([[{ t: "n", f: "Source!A1", v: 7 }], ["row"]])
  s["!rows"] = [{ hidden: true }]
  utils.book_append_sheet(original, s, "A|B")
  utils.book_append_sheet(original, utils.aoa_to_sheet([[7]]), "Source")
  utils.book_append_sheet(original, utils.aoa_to_sheet([[false]]), "A_B")
  const { book } = openWorkbook(
    new Uint8Array(
      write(original, { type: "array", bookType: "xlsx", cellStyles: true })
    )
  )
  const { blob } = split(book, "book.xlsx", ["A|B", "A_B"])
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(Object.keys(files)).toEqual(["A_B.xlsx", "A_B (2).xlsx"])
  const sheet = workbook(files["A_B.xlsx"]!).Sheets["A|B"]!
  expect(sheet.A1.v).toBe(7)
  expect(sheet.A1.f).toBeUndefined()
  expect(sheet["!rows"]?.[0]?.hidden).toBe(true)
  expect(() => split(book, "all.xlsx", Array(65536).fill("a"))).toThrow(
    "too large"
  )
})
it("distinguishes empty styled cells from missing array results", () => {
  const files = unzipSync(
    new Uint8Array(
      readFileSync("tools/xlsx-to-ods-converter/fixtures/typed.xlsx")
    )
  )
  const path = "xl/worksheets/sheet1.xml"
  files[path] = strToU8(
    strFromU8(files[path]!)
      .replace(
        /<c r="D4".*?<\/row>/,
        '<c r="D4"><f t="array" ref="D4:E4">SUM(1,2)</f><v>3</v></c><c r="E4"/></row>'
      )
      .replace('<row r="6">', '<row r="6"><c r="A6" s="1"/>')
  )
  const { book, sheets } = openWorkbook(zipSync(files))
  expect(sheets[0]!.missing).toBe(1)
  expect(book.Sheets["Data 中文"]!.D4.v).toBe(3)
  expect(book.Sheets["Data 中文"]!.E4).toBeUndefined()
  expect(book.Sheets["Data 中文"]!.A6).toBeUndefined()
})

it("includes values outside a stale worksheet dimension", async () => {
  const files = unzipSync(
    new Uint8Array(
      readFileSync("tools/xlsx-to-ods-converter/fixtures/typed.xlsx")
    )
  )
  const path = "xl/worksheets/sheet1.xml"
  files[path] = strToU8(
    strFromU8(files[path]!).replace('ref="A1:E6"', 'ref="A1:B2"')
  )
  const { book, sheets } = openWorkbook(zipSync(files))
  expect(sheets[0]!.range).toBe("A1:E6")
  const { blob } = split(book, "source.xlsx", ["Data 中文"])
  expect(
    workbook(new Uint8Array(await blob.arrayBuffer())).Sheets["Data 中文"]!.C6.v
  ).toBe("https://example.invalid/literal")
})
it("does not include other sheets' custom formats in any exported file", async () => {
  const source = utils.book_new()
  for (const name of ["Summary", "Hidden", "Other"]) {
    const sheet = utils.aoa_to_sheet([[42]])
    sheet.A1.z = '0.00 "' + name + ' reference"'
    utils.book_append_sheet(source, sheet, name)
  }
  utils.book_set_sheet_visibility(source, "Hidden", 2)
  const { book } = openWorkbook(
    new Uint8Array(write(source, { type: "array", bookType: "xlsx" }))
  )
  expect(book.Sheets.Hidden!.A1.z).toContain("Hidden reference")
  const { blob } = split(book, "book.xlsx", ["Summary", "Other"])
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  for (const [own, other] of [
    ["Summary", "Other"],
    ["Other", "Summary"],
  ]) {
    const xml = Object.values(unzipSync(files[own + ".xlsx"]!))
      .map((b) => strFromU8(b))
      .join("")
    expect(xml).toContain(own + " reference")
    expect(xml).not.toContain(other + " reference")
    expect(xml).not.toContain("Hidden reference")
  }
})
it("preserves numeric Unicode references, escaped text and counts omitted array cells", async () => {
  const files = unzipSync(
    new Uint8Array(
      readFileSync("tools/xlsx-to-ods-converter/fixtures/typed.xlsx")
    )
  )
  const path = "xl/worksheets/sheet1.xml"
  files[path] = strToU8(
    strFromU8(files[path]!)
      .replace("00123", "&#128512; &#x20BB7;田")
      .replace("<v>cached text</v>", "<v>&#30000; &amp;lt;abc&amp;gt;</v>")
      .replace(
        /<c r="D4".*?<\/row>/,
        '<c r="D4"><f t="array" ref="D4:E10004">A1:A2</f><v>3</v></c></row>'
      )
  )
  const { book, sheets } = openWorkbook(zipSync(files))
  expect(sheets[0]!.missing).toBe(20001)
  const { blob } = split(book, "source.xlsx", ["Data 中文"])
  const sheet = workbook(new Uint8Array(await blob.arrayBuffer())).Sheets[
    "Data 中文"
  ]!
  expect(sheet.B1.v).toBe("😀 𠮷田")
  expect(sheet.C4.v).toBe("田 &lt;abc&gt;")
})
