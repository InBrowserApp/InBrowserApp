import { readFileSync } from "node:fs"
import { afterEach, expect, it, vi } from "vitest"
afterEach(() => {
  self.onmessage = null
  vi.restoreAllMocks()
})
it("opens the workbook once, serves different exports and reports invalid data", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  await import("./worker")
  const run = (data: unknown) => self.onmessage!({ data } as MessageEvent)
  const bytes = new Uint8Array(
    readFileSync("tools/xlsx-to-ods-converter/fixtures/typed.xlsx")
  )
  await run({ file: new File([bytes], "test.xlsx") })
  expect(post).toHaveBeenLastCalledWith({
    sheets: expect.arrayContaining([
      expect.objectContaining({ name: "Data 中文", missing: 1 }),
    ]),
  })
  await run({ names: ["Empty"] })
  expect(post).toHaveBeenLastCalledWith({
    filename: "Empty.xlsx",
    blob: expect.any(Blob),
  })
  await run({ names: ["Empty", "Data 中文"] })
  expect(post).toHaveBeenLastCalledWith({
    filename: "test-sheets.zip",
    blob: expect.any(Blob),
  })
  await run({ file: new File(["bad"], "bad.xlsx") })
  expect(post).toHaveBeenLastCalledWith({ error: "invalid" })
})
