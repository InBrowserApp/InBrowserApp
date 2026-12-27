import { afterEach, expect, test, vi } from "vitest"
import {
  readWorkbookFile,
  type Workbook,
} from "@workspace/spreadsheet-export/read-workbook"
vi.mock("@workspace/spreadsheet-export/read-workbook", () => ({
  readWorkbookFile: vi.fn(),
}))

const file = new File(["data"], "input.xlsx")
async function run(source: File = file) {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((event: { data: File }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage!({ data: source })
  return worker.postMessage.mock.calls[0]![0]
}
afterEach(() => vi.unstubAllGlobals())

function book(sheet: Record<string, unknown>) {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    SheetNames: ["Hidden", "Empty", "List"],
    Workbook: { Sheets: [{ Hidden: 1 }, { Hidden: 0 }, { Hidden: 0 }] },
    Sheets: { Hidden: { A1: { t: "s", v: "Secret" } }, Empty: {}, List: sheet },
  } as Workbook["book"])
}
test("reads only populated cells and visible sheets, in column and row order", async () => {
  book({
    "!ref": "A1:XFD1048576",
    AA9: { t: "n", v: 123, w: "000123" },
    Z9: { t: "s", v: "Mae" },
    Z3: { t: "s", v: "Name" },
    AA3: { t: "s", v: "Phone" },
    AA12: { t: "n", v: 123456789012, w: "1.23E+11" },
    AA13: { t: "e", v: 7 },
    AA14: { t: "z", f: "A2" },
    AA15: { t: "z", f: "A3", v: 0 },
    AA16: { t: "s", v: "  " },
    Z17: { t: "z" },
  })
  expect(await run()).toEqual([
    {
      name: "List",
      columns: ["Z", "AA"],
      missing: true,
      rows: [
        { Z: "Name", AA: "Phone" },
        { Z: "Mae", AA: "000123" },
        { AA: "123456789012" },
      ],
    },
  ])
  expect(readWorkbookFile).toHaveBeenCalledWith(file, false, 128 * 1024 ** 2)
})
test("rejects oversized files, tables, and text before returning partial output", async () => {
  expect(await run({ size: 34 * 1024 ** 2 } as File)).toBe("limit")
  book({ A1: { t: "s", v: "x".repeat(8000001) } })
  expect(await run()).toBe("limit")
  book(
    Object.fromEntries(
      Array.from({ length: 20002 }, (_, i) => [
        "A" + (i + 1),
        { t: "s", v: "a" },
      ])
    )
  )
  expect(await run()).toBe("limit")
})
test("reports unreadable legacy spreadsheets", async () => {
  expect(
    await run({
      name: "Book.XLS",
      arrayBuffer: async () => new ArrayBuffer(2),
    } as File)
  ).toBe("failed")
})
