import { PDFDocument } from "pdf-lib"
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { calculate, millimeters } from "./core/pattern"
import { pdfFile } from "./pdf"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
test("keeps C6 at full scale on both papers with 10 mm tabs and a shorter back", async () => {
  for (const paper of ["A4", "US Letter"] as const) {
    const p = calculate(
      { width: "162", height: "114" },
      "mm",
      paper,
      "en"
    ).pattern!
    expect(p.oversized).toBe(false)
    expect(p.fold).toBe("M10 38 H172 V152 H10 Z")
    expect(p.cut).toContain("L171 260 H11")
    expect(p.glue).toContain("M12.5 158 h5.5 v100")
    expect(p.y).toBeGreaterThanOrEqual(7)
    const doc = await PDFDocument.load(await pdfFile(p))
    expect(doc.getPageCount()).toBe(1)
    const page = doc.getPage(0)
    expect((page.getWidth() * 25.4) / 72).toBeCloseTo(
      paper === "A4" ? 210 : 215.9
    )
    expect((page.getHeight() * 25.4) / 72).toBeCloseTo(
      paper === "A4" ? 297 : 279.4
    )
  }
})
test("uses landscape when possible, then full-size custom paper, within PDF limits", () => {
  const page = (width: string, height: string) =>
    calculate({ width, height }, "mm", "A4", "en")
  expect(page("220", "80").pattern).toMatchObject({
    pageWidth: 297,
    pageHeight: 210,
    oversized: false,
  })
  expect(page("220", "110").pattern).toMatchObject({
    pageWidth: 254,
    oversized: true,
  })
  expect(page("5046", "40").pattern?.pageWidth).toBe(5080)
  expect(page("5047", "40").large).toBe(true)
  expect(page("39", "wrong").errors).toEqual({ width: true, height: true })
  expect(page("60", "").errors.height).toBe(true)
})
test("converts localized dimensions without changing the pattern or invalid fields", () => {
  expect(millimeters({ width: "５０，８", height: "" }, "mm", "de")).toEqual({
    width: 50.8,
    height: "",
  })
  expect(
    calculate({ width: "0".repeat(100) + "162", height: 114 }, "mm", "A4", "en")
      .errors.width
  ).toBe(true)
  const limits = millimeters({ width: "5046", height: "40" }, "mm", "en")
  expect(calculate(limits, "in", "A4", "en").pattern?.pageWidth).toBe(5080)
  expect(millimeters(limits, "in", "en")).toEqual({ width: 5046, height: 40 })
  expect(
    calculate({ width: "๔๐", height: "๔๐" }, "mm", "A4", "th").pattern
  ).toBeDefined()
})
test("changes presets, handles custom inputs and resets the sheet", () => {
  render(<Tool messages={m} lang="en" />)
  const [size, paper] = screen.getAllByRole("combobox")
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  edit(paper!, "US Letter")
  edit(size!, "US A7")
  screen.getByRole("link", { name: m.tiler })
  const inches = screen.getByRole("button", { name: "in" })
  fireEvent.click(inches)
  fireEvent.click(inches)
  screen.getByDisplayValue("7.25")
  edit(size!, "custom")
  edit(screen.getByLabelText(m.width), "1")
  screen.getByText(m.invalid)
  expect(screen.queryByRole("img")).toBeNull()
  edit(screen.getByLabelText(m.width), "500")
  screen.getByText(m.large)
  fireEvent.click(screen.getByText(m.reset))
  screen.getByDisplayValue("162")
  screen.getByDisplayValue("A4")
  fireEvent.click(inches)
  screen.getByDisplayValue("6.378")
  edit(screen.getByLabelText(m.height), "4.5")
  fireEvent.click(screen.getByRole("button", { name: "mm" }))
  screen.getByDisplayValue("162")
  screen.getByDisplayValue("114.3")
  screen.getByRole("img")
})
test("allows retry after a failed download", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("download")
  })
  render(<Tool messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.failed)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(screen.queryByText(m.failed)).toBeNull()
})
