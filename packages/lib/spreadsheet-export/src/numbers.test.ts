import { readFileSync } from "node:fs"
import { unzipSync, strFromU8 } from "fflate"
import { expect, test } from "vitest"
import { exportCsvArchive } from "./export-csv-archive"
import { exportWorksheet } from "./export-worksheet"
import { readWorkbook } from "./read-workbook"

function numbers(name: string) {
  const data = readFileSync(
    `tools/numbers-to-xlsx-converter/fixtures/${name}.numbers`
  )
  return readWorkbook({
    file: new File([new Uint8Array(data)], "Budget.numbers"),
    format: "numbers",
  })
}
const signal = new AbortController().signal

test("exports one CSV per Numbers table with original names, dates, durations and UTF-8 text", async () => {
  const workbook = await numbers("typed")
  expect(workbook.sheets.map((s) => s.name)).toEqual([
    "数据 / العربية: [2026]? - Budget",
    "数据 / العربية: [2026]? - Budget / Q4",
    "Empty - No data",
    "A very long worksheet name that exceeds Excel limits - Repeated",
  ])
  const output = await exportCsvArchive(workbook, signal)
  const zip = unzipSync(new Uint8Array(await output.blob.arrayBuffer()))
  const names = Object.keys(zip)
  expect(names).toHaveLength(4)
  expect(names[1]).toBe("数据 _ العربية_ [2026]_ - Budget _ Q4.csv")
  const [first, second, empty, last] = Object.values(zip).map((bytes) =>
    strFromU8(bytes)
  )
  expect(first).toContain(
    "00123,123.75\r\nTRUE,2026-10-10 12:30:00\r\n=literal,中文 🚀 العربية\r\n"
  )
  expect(Number(first!.split("\r\n")[3]!.split(",")[0])).toBeCloseTo(26.5 / 24)
  expect(second).toBe("second table\r\n")
  expect(empty).toBe("")
  expect(last).toBe("last\r\n")
})
test("reads a CSV range across tile boundaries", async () => {
  const workbook = await numbers("multi-tile")
  const result = await exportWorksheet(
    workbook,
    {
      sheet: 0,
      range: "A256:B257",
      values: "formatted",
      format: "csv",
      firstRowHeader: true,
    },
    signal
  )
  expect(result.text).toBe("255,行 255\r\n256,行 256\r\n")
})
test("rejects encrypted or incomplete archives", async () => {
  await expect(numbers("protected")).rejects.toThrow("protected")
  await expect(numbers("partial-tile")).rejects.toThrow(
    "incomplete row tile index"
  )
})
