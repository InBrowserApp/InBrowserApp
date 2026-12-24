import { readFileSync } from "node:fs"
import { expect, it } from "vitest"
import { read, utils, write } from "xlsx"
import { unzipSync, strFromU8 } from "fflate"
import { merge } from "./merge"

const fixture = (name = "typed") =>
  new File(
    [
      Uint8Array.from(
        readFileSync("tools/xlsx-to-ods-converter/fixtures/" + name + ".xlsx")
      ),
    ],
    name + ".xlsx"
  )
async function merged(...files: File[]) {
  const reply = await merge(files)
  if ("error" in reply) throw new Error(reply.error)
  const bytes = new Uint8Array(await reply.output.arrayBuffer())
  return {
    ...reply,
    book: read(bytes, { type: "array", cellNF: true }),
    xml: Object.values(unzipSync(bytes))
      .map((b) => strFromU8(b))
      .join(""),
  }
}
it("retains only visible tabs, saved values and their number formats", async () => {
  const { book, tabs, missing, xml } = await merged(fixture(), fixture())
  expect(book.SheetNames).toEqual([
    "Data 中文",
    "Empty",
    "Data 中文 (2)",
    "Empty (2)",
  ])
  expect(tabs[2]).toEqual({
    index: 1,
    original: "Data 中文",
    final: "Data 中文 (2)",
  })
  expect(missing).toBe(2)
  expect(xml).not.toMatch(/hidden value|never-fetch|<f[ >]/)
  const sheet = book.Sheets["Data 中文 (2)"]!
  expect(sheet.B1.v).toBe("00123")
  expect(sheet.D2.z).toBe("0.0%")
  expect(sheet.A4.v).toBe(44)
  expect(sheet.D4?.v).toBeUndefined()
  expect(sheet.A2).toMatchObject({ t: "s", v: "=literal" })
})
it("rejects invalid inputs or mixed epochs and preserves a common 1904 epoch", async () => {
  const older = fixture("epoch-1904")
  expect(await merge([fixture(), older])).toEqual({ error: "dates" })
  expect(await merge([older, new File(["bad"], "bad.xlsx")])).toEqual({
    error: "invalid",
    index: 1,
  })
  const { book } = await merged(older, older)
  expect(book.Workbook?.WBProps?.date1904).toBe(true)
  expect(book.Sheets["Epoch 1904 (2)"]!.A1.v).toBe(0)
})
it("keeps case-insensitive tab names unique within 31 UTF-16 units", async () => {
  const name = "A".repeat(26) + "😀xyz"
  function file(tab: string) {
    const book = utils.book_new()
    utils.book_append_sheet(book, utils.aoa_to_sheet([[1]]), tab)
    return new File(
      [write(book, { type: "array", bookType: "xlsx" })],
      "report.xlsx"
    )
  }
  const { book } = await merged(
    file(name),
    file(name.toLowerCase()),
    file(name)
  )
  expect(book.SheetNames).toEqual([
    name,
    "a".repeat(26) + " (2)",
    "A".repeat(26) + " (3)",
  ])
})
it("checks the total declared size before decompressing a workbook", async () => {
  const bytes = new Uint8Array(await fixture().arrayBuffer())
  const view = new DataView(bytes.buffer)
  const directory = view.getUint32(bytes.length - 6, true)
  expect(view.getUint32(directory, true)).toBe(0x02014b50)
  view.setUint32(directory + 24, 100 * 1024 * 1024, true)
  expect(await merge([fixture(), new File([bytes], "large.xlsx")])).toEqual({
    error: "failed",
  })
})
