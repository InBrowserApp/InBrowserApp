import { afterEach, expect, test, vi } from "vitest"
import {
  readWorkbookFile,
  type Workbook,
} from "@workspace/spreadsheet-export/read-workbook"
vi.mock("@workspace/spreadsheet-export/read-workbook", () => ({
  readWorkbookFile: vi.fn(),
}))

const file = new File(["data"], "input.xlsm")
async function run() {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((event: { data: File }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage!({ data: file })
  return worker.postMessage.mock.calls[0]![0]
}
afterEach(() => vi.unstubAllGlobals())

test("extracts sparse cell formulas, formatted results and errors without evaluating them", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    SheetNames: ["Budget", "Chart", "Rates"],
    Workbook: { Sheets: [{ Hidden: 0 }, { Hidden: 0 }, { Hidden: 1 }] },
    Sheets: {
      Budget: {
        "!ref": "A1:XFD1048576",
        A1: { t: "s", v: "=1+2" },
        B4: { f: "SUM(B2:B3)", v: 1500, w: "1,500.00", t: "n" },
        XFD1048576: { t: "z", v: 0, f: "_xlfn.IFS(A1=0,1)" },
      },
      Chart: { "!type": "chart" },
      Rates: { A1: { t: "e", w: "#SPILL!", f: "A2:A5" } },
    },
  } as Workbook["book"])
  expect(await run()).toEqual([
    {
      sheet: "Budget",
      address: "B4",
      formula: "=SUM(B2:B3)",
      result: "1,500.00",
    },
    {
      sheet: "Budget",
      address: "XFD1048576",
      formula: "=_xlfn.IFS(A1=0,1)",
      result: null,
    },
    { sheet: "Rates", address: "A1", formula: "=A2:A5", result: "#SPILL!" },
  ])
  expect(readWorkbookFile).toHaveBeenCalledWith(file, true, 128 * 1024 ** 2)
})
test("reports incomplete workbooks instead of returning a partial list", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    SheetNames: ["Missing"],
    Sheets: {},
  })
  expect(await run()).toBe("failed")
})

test("declines an oversized report instead of exporting a truncated list", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    SheetNames: ["Large"],
    Sheets: { Large: { A1: { t: "s", f: "A2", v: "x".repeat(8_000_000) } } },
  })
  expect(await run()).toBe("limit")
})
