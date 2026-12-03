import { CsvRowError } from "@workspace/record-csv"
import { expect, test } from "vitest"

import { makeLabels } from "./codes"
import { readLabelsCsv } from "./csv"

test("reads quoted, delimited and empty CSV records without changing encoded values", () => {
  const csv = readLabelsCsv(
    '\uFEFF SKU ;Product;Other\r\n" 00012 ";"Cup; blue";\r\n;;\r\n00013;'
  )
  expect(csv).toEqual({
    headers: ["SKU", "Product", "Other"],
    rows: [
      { row: 2, cells: [" 00012 ", "Cup; blue", ""] },
      { row: 4, cells: ["00013", ""] },
    ],
  })
  expect(readLabelsCsv(" \n ")).toEqual({ headers: [], rows: [] })
  expect(() => readLabelsCsv("SKU,Product\n1,Cup,Extra")).toThrow(CsvRowError)
})

test("preserves the selected payload and reports missing, invalid and dense codes by row", () => {
  const { rows } = readLabelsCsv(
    `Product,SKU\nCup,00012\nEmpty,\nBottle,瓶\nLong,${"a".repeat(50)}\nMissing\nFNC,BeforeÊAfter`
  )
  const { labels, problems } = makeLabels(rows, 1, 0, "CODE128", "letter")
  expect(labels).toMatchObject([
    { value: "00012", caption: "Cup", symbol: { rows: 1 } },
  ])
  expect(labels[0]?.symbol.path).toMatch(/^M10 /)
  expect(problems).toEqual([
    { row: 3, reason: "missingValue" },
    { row: 4, reason: "invalidValue" },
    { row: 5, reason: "tooDense" },
    { row: 6, reason: "missingValue" },
    { row: 7, reason: "invalidValue" },
  ])
})

test("creates QR codes for Unicode and supports labels without printed text", () => {
  const { rows } = readLabelsCsv("Asset\n库位 A-009")
  const { labels, problems } = makeLabels(rows, 0, -1, "QR", "a4")
  expect(problems).toEqual([])
  expect(labels).toMatchObject([
    { value: "库位 A-009", caption: "", symbol: { columns: 29, rows: 29 } },
  ])
  expect(labels[0]?.symbol.path).toContain("M4 4")
})

test("reports a QR code that would print below the minimum module size", () => {
  const { rows } = readLabelsCsv(`Code\n${"x".repeat(500)}`)
  expect(makeLabels(rows, 0, -1, "QR", "letter").problems).toEqual([
    { row: 2, reason: "tooDense" },
  ])
})

test("keeps separators inside single-column payloads and honors explicit CSV separators", () => {
  const sample = "https://example.com/?ids=a;b"
  expect(readLabelsCsv(`URL\n${sample}\n${sample}`).rows[0]?.cells).toEqual([
    sample,
  ])
  expect(readLabelsCsv("sep=;\nSKU;Name\n0001;Cup").rows).toEqual([
    { row: 3, cells: ["0001", "Cup"] },
  ])
})

test("reports an over-capacity QR payload without dropping the following record", () => {
  const { rows } = readLabelsCsv(`Code\n${"x".repeat(5000)}\nOK`)
  const { labels, problems } = makeLabels(rows, 0, -1, "QR", "a4")
  expect(problems).toEqual([{ row: 2, reason: "invalidValue" }])
  expect(labels.map(({ value }) => value)).toEqual(["OK"])
})

test("uses the comma header when the same punctuation recurs inside payloads", () => {
  const first = "https://example.test/a;b;c"
  const second = "https://example.test/d;e;f"
  expect(
    readLabelsCsv(`URL;Source;Ref,Caption\n${first},A\n${second},B`)
  ).toEqual({
    headers: ["URL;Source;Ref", "Caption"],
    rows: [
      { row: 2, cells: [first, "A"] },
      { row: 3, cells: [second, "B"] },
    ],
  })
})

test("keeps the detected delimiter when a comma parse does not fit", () => {
  expect(readLabelsCsv('SKU;Title\n"0012";"Cup, blue"').rows[0]?.cells).toEqual(
    ["0012", "Cup, blue"]
  )
  expect(
    readLabelsCsv("SKU;Title,extra\n0012;Cup,blue,tall\n0013;Cup").headers
  ).toEqual(["SKU", "Title,extra"])
})
