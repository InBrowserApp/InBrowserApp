import Papa from "papaparse"
import { expect, test } from "vitest"
import { resultsCsv, scanRows } from "./results"

test("retains each symbol, even with matching text, and flags a blank page", () => {
  const source = { filename: "tickets.pdf", page: 2 }
  const code = { format: "QRCode", text: "00123" }
  expect(scanRows(source, [code, code])).toEqual([
    { ...source, status: "found", code },
    { ...source, status: "found", code },
  ])
  expect(scanRows({ ...source, page: 3 }, [])).toEqual([
    { ...source, page: 3, status: "missing" },
  ])
})

test("exports source pages, blank image pages, skipped rows and exact ordinary values", () => {
  const csv = resultsCsv([
    ...scanRows({ filename: "标签,集.pdf", page: 1 }, [
      { format: "QRCode", text: '00123,"hello"\nworld' },
    ]),
    ...scanRows({ filename: "标签,集.pdf", page: 2 }, []),
    { filename: "scan.png", page: null, status: "failed" },
  ])
  expect(csv.charCodeAt(0)).toBe(0xfeff)
  expect(Papa.parse(csv, { skipEmptyLines: true }).data).toEqual([
    ["filename", "page", "format", "value", "status"],
    ["标签,集.pdf", "1", "QRCode", '00123,"hello"\nworld', "found"],
    ["标签,集.pdf", "2", "", "", "missing"],
    ["scan.png", "", "", "", "failed"],
  ])
})

test("treats a formula-like filename or barcode value as spreadsheet text", () => {
  const csv = resultsCsv(
    scanRows({ filename: "=1+1.png", page: null }, [
      { format: "QRCode", text: "@SUM(1,2)" },
      { format: "Code128", text: "+123-456" },
    ])
  )
  expect(Papa.parse(csv, { skipEmptyLines: true }).data[1]).toEqual([
    "'=1+1.png",
    "",
    "QRCode",
    "'@SUM(1,2)",
    "found",
  ])
  expect(Papa.parse(csv, { skipEmptyLines: true }).data[2]).toEqual([
    "'=1+1.png",
    "",
    "Code128",
    "'+123-456",
    "found",
  ])
})
