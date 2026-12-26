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
import { calculate, convert, defaults, type Values } from "./core/pattern"
import { pdfFile, svgFile } from "./export"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const layout = (values: Partial<Values>) =>
  calculate({ ...defaults, ...values }, "mm", "en")

test("a 30-40-50 cone opens into a 216 degree sector with the base arc at full scale", () => {
  const p = layout({ top: "0", height: "40", tab: "0" }).pattern!
  expect(p.slant).toBe(50)
  expect(p.angle).toBeCloseTo(216, 10)
  expect(p.width).toBeCloseTo(110)
  expect(p.join).toBe("")
  expect(p.cut.endsWith(" Z")).toBe(true)
  expect(svgFile(p)).not.toContain('id="seam"')
})
test("frustums can be inverted and neighboring diameters converge to a cylinder", () => {
  const p = layout({}).pattern!
  expect(layout({ bottom: "30", top: "60" }).pattern).toEqual(p)
  expect(p.slant).toBeCloseTo(Math.hypot(75, 15))
  expect(p.angle).toBeCloseTo((360 * 15) / p.slant)
  expect(p.join).toContain(" L ")
  const rect = layout({ top: "60" }).pattern!
  expect(rect.angle).toBe(0)
  expect(rect.width).toBeCloseTo(60 * Math.PI + 18, 9)
  expect(rect.height).toBe(85)
  expect(rect.cut).not.toContain(" C ")
  const close = layout({ top: "59.999999999" }).pattern!
  expect(close.width).toBeCloseTo(rect.width, 7)
  expect(close.height).toBeCloseTo(rect.height, 7)
  expect(close.cut).not.toMatch(/NaN|Infinity/)
})
test("bounds dimensions, seam tabs, overlapping wedges and oversize sheets", () => {
  expect(
    layout({ bottom: "0", top: "-.1", tab: "wrong", height: "5001" }).errors
  ).toEqual({
    bottom: "positive",
    top: "nonnegative",
    tab: "nonnegative",
    height: "range",
  })
  expect(layout({ bottom: "0.99", height: "1e2" }).errors).toEqual({
    bottom: "positive",
    height: "positive",
  })
  expect(layout({ top: "", height: "40", tab: "" }).pattern!.slant).toBe(50)
  expect(
    layout({ bottom: "3", top: "0", height: "200", tab: "9" }).errors.tab
  ).toBe("wide")
  expect(layout({ tab: "60" }).errors.tab).toBe("wide")
  expect(layout({ top: "1", bottom: "1" }).errors.tab).toBe("wide")
  expect(layout({ top: "0", height: "1" }).errors.tab).toBe("overlap")
  expect(layout({ top: "0", height: "12", tab: "2" }).pattern).toBeDefined()
  expect(layout({ top: "2000", bottom: "2000" }).large).toBe(true)
})
test("converts localized inputs without changing physical dimensions", () => {
  const changed = convert(
    { ...defaults, bottom: "25.4", top: "" },
    "mm",
    "in",
    "en"
  )
  expect(changed.bottom).toBe("1")
  expect(changed.top).toBe("")
  expect(
    calculate({ ...defaults, top: "２，５" }, "cm", "de").pattern!.slant
  ).toBeCloseTo(Math.hypot(750, 287.5))
  expect(
    convert({ ...defaults, bottom: "2,54" }, "cm", "in", "de").bottom
  ).toBe("1")
})
test("switching units preserves exact tab limits and matching ends", () => {
  const inches = convert(
    { ...defaults, top: "60", height: "16" },
    "mm",
    "in",
    "en"
  )
  expect(calculate(inches, "in", "en").errors.tab).toBe("wide")
  const mm = convert(convert(defaults, "mm", "in", "en"), "in", "mm", "en")
  expect(mm).toEqual(defaults)
  expect(layout({ ...mm, bottom: "30" }).pattern!.angle).toBe(0)
})
test("PDF and SVG declare consistent physical page sizes with and without a tab", async () => {
  for (const tab of ["0", "8"]) {
    const p = layout({ tab }).pattern!
    const doc = await PDFDocument.load(await pdfFile(p))
    expect(doc.getPageCount()).toBe(1)
    const page = doc.getPage(0)
    expect((page.getWidth() * 25.4) / 72).toBeCloseTo(p.width, 6)
    expect((page.getHeight() * 25.4) / 72).toBeCloseTo(p.height, 6)
    const svg = svgFile(p)
    expect(svg).toContain('width="' + p.width + 'mm"')
    expect(svg).toContain(p.cut)
    expect(svg.includes('id="seam"')).toBe(tab !== "0")
  }
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("updates the preview and removes export actions for bad input", () => {
  render(<Tool messages={m} lang="en" />)
  screen.getByText(m.join)
  edit(m.bottom, "60.")
  click("mm")
  screen.getByDisplayValue("60.")
  edit(m.bottom, "60")
  edit(m.top, "60")
  screen.getByText(m.wrap)
  click("cm")
  expect((screen.getByLabelText(m.bottom) as HTMLInputElement).value).toBe("6")
  edit(m.tab, "0")
  expect(screen.queryByText(m.join)).toBeNull()
  edit(m.bottom, "0")
  screen.getByText(m.positive)
  expect(screen.queryByText(m.pdf)).toBeNull()
  edit(m.bottom, "200")
  edit(m.top, "200")
  screen.getByText(m.large)
  click(m.reset)
  screen.getByText(m.angle)
  expect(screen.getByRole("link").getAttribute("href")).toBe("../pdf-tiler/")
})
test("downloads both formats and recovers after a failed save", async () => {
  render(<Tool messages={m} lang="en" />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("failed")
  })
  click(m.svg)
  await screen.findByText(m.failed)
  click(m.svg)
  expect(screen.queryByText(m.failed)).toBeNull()
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "cone-template.svg"
  )
  click(m.pdf)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "cone-template.pdf"
    )
  )
})
