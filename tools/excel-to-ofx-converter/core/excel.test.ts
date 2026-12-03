import { expect, it, vi } from "vitest"
import { read, utils, write } from "xlsx"
import { readExcel } from "./excel"

vi.mock("xlsx", { spy: true })

it.each(["xlsx", "xls"] as const)(
  "reads sheet names, dates, amounts and empty positions from %s",
  (bookType) => {
    const book = utils.book_new()
    book.Workbook = { WBProps: { date1904: true } }
    utils.book_append_sheet(book, utils.aoa_to_sheet([["Cover"]]), "Read me")
    const sheet = utils.aoa_to_sheet([
      [],
      ["Date", "Description", "Amount", "Unsupported"],
      [1, "Café", -5.75, true],
      [2, undefined, 42],
    ])
    utils.book_append_sheet(book, sheet, "Statement")
    const sheets = readExcel(write(book, { type: "array", bookType }))
    expect(sheets.map(({ name }) => name)).toEqual(["Read me", "Statement"])
    expect(sheets[1]?.date1904).toBe(true)
    expect(sheets[1]?.rows[0]).toBeUndefined()
    expect(sheets[1]?.rows[2]).toEqual([1, "Café", -5.75, undefined])
    expect(sheets[1]?.rows[3]?.[1]).toBeUndefined()
  }
)

it("does not treat a mislabeled text file as a workbook", () => {
  const input = new TextEncoder().encode("Date,Description,Amount")
  expect(() => readExcel(input.buffer)).toThrow("Invalid Excel workbook")
})

it("preserves empty worksheets in the selector", () => {
  const book = utils.book_new()
  utils.book_append_sheet(book, utils.aoa_to_sheet([]), "Empty")
  expect(
    readExcel(write(book, { type: "array", bookType: "xlsx" }))[0]?.rows
  ).toEqual([])
})

it("presents chart sheets without inventing transaction rows", () => {
  vi.mocked(read).mockReturnValueOnce({
    SheetNames: ["Chart"],
    Sheets: { Chart: { "!type": "chart" } },
  })
  const signature = Uint8Array.of(0x50, 0x4b, 0x03, 0x04)
  expect(readExcel(signature.buffer)).toEqual([
    { name: "Chart", rows: [], date1904: undefined },
  ])
})
