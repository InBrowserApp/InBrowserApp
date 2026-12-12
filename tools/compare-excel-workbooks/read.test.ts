import { expect, test, vi } from "vitest"
import {
  readWorkbookFile,
  type Workbook,
} from "@workspace/spreadsheet-export/read-workbook"
import { readBook } from "./read"
vi.mock(
  "@workspace/spreadsheet-export/read-workbook",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("@workspace/spreadsheet-export/read-workbook")
    >()),
    readWorkbookFile: vi.fn(),
  })
)

const file = new File([""], "input.xlsx")
const snapshot = {
  book: {
    SheetNames: ["Hidden", "Chart"],
    Sheets: {
      Hidden: {
        "!ref": "A1:XFD1048576",
        A1: { t: "s", v: "00123" },
        B3: { t: "e", v: 7, w: "#DIV/0!" },
        C3: { t: "z", v: 0, f: "1/0" },
        D3: { t: "z" },
        E5: { t: "n", v: 24, w: "24.00" },
        F2: { t: "b", v: false },
        G8: { t: "e", w: "#SPILL!", f: "A1:A7" },
        H8: { t: "e", w: "#CALC!" },
        XFD1048576: { t: "n", v: 1 },
      },
      Chart: { "!type": "chart" },
    },
  },
  sheets: [
    { name: "Hidden", hidden: true, range: "A1:XFD1048576" },
    { name: "Chart", hidden: false, range: "" },
  ],
  filename: file.name,
} as Workbook

test("reads sparse cells, hidden sheets, cached errors and absent results without evaluating formulas", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce(snapshot.book)
  const result = await readBook(file)
  expect(readWorkbookFile).toHaveBeenCalledWith(file, true)
  expect([...result.keys()]).toEqual(["Hidden"])
  expect(Object.fromEntries(result.get("Hidden")!)).toEqual({
    A1: { value: '"00123"' },
    B3: { value: "#DIV/0!" },
    C3: { value: "", formula: "=1/0" },
    E5: { value: "24" },
    F2: { value: "false" },
    G8: { value: "#SPILL!", formula: "=A1:A7" },
    H8: { value: "#CALC!" },
    XFD1048576: { value: "1" },
  })
})

test("rejects chart-only workbooks", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    ...snapshot.book,
    SheetNames: ["Chart"],
  })
  await expect(readBook(file)).rejects.toThrow("No worksheets")
})

test("rejects a missing worksheet", async () => {
  vi.mocked(readWorkbookFile).mockResolvedValueOnce({
    ...snapshot.book,
    SheetNames: ["Missing"],
  })
  await expect(readBook(file)).rejects.toThrow("Missing sheet")
})
