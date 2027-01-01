import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, it, expect, vi } from "vitest"
import { PDFDocument, PrintScaling, PageSizes } from "pdf-lib"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { layout, defaults, denominators } from "./core/circles"
import { createPdf } from "./core/pdf"
import PrintableFractionCircles from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("sorts by denominator and fills spare spaces in the last sheet", () => {
  const pages = layout({
    ...defaults,
    selected: [8, 1, 5, 3, 7, 6, 4],
    repeat: true,
  }).pages
  expect(pages.map((page) => page.map((c) => c.n))).toEqual([
    [1, 3, 4, 5, 6, 7],
    [8, 1, 3, 4, 5, 6],
  ])
  expect(layout({ ...defaults, selected: [], repeat: true }).pages).toEqual([])
})
it("spaces the radii evenly and labels each sector", () => {
  for (const c of layout({
    ...defaults,
    selected: denominators,
  }).pages.flat()) {
    expect(c.texts).toHaveLength(c.n === 1 ? 1 : 2 * c.n)
    const rays = c.lines.filter(([x, y]) => x === c.x && y === c.y)
    expect(rays).toHaveLength(c.n === 1 ? 0 : c.n)
    rays.forEach(([x, y, u, v], i) => {
      expect(Math.hypot(u - x, v - y)).toBeCloseTo(40)
      const next = rays[(i + 1) % c.n]!
      expect(Math.hypot(next[2] - u, next[3] - v)).toBeCloseTo(
        80 * Math.sin(Math.PI / c.n)
      )
    })
  }
})
it("exports both pages at actual size", async () => {
  for (const paper of ["A4", "Letter"] as const) {
    const sheet = layout({
      ...defaults,
      selected: denominators,
      labels: paper === "A4",
      color: paper === "A4",
      paper,
    })
    const doc = await PDFDocument.load(await createPdf(sheet, "分数圆"))
    expect(doc.getPageCount()).toBe(2)
    expect(doc.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
      PrintScaling.None
    )
    expect(doc.getTitle()).toBe("分数圆")
    for (const page of doc.getPages()) {
      expect(page.getWidth()).toBeCloseTo(PageSizes[paper][0], 1)
      expect(page.getHeight()).toBeCloseTo(PageSizes[paper][1], 1)
    }
  }
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
it("switches presets, blocks an empty selection and recovers from a failed download", async () => {
  render(<PrintableFractionCircles messages={m} title="Fraction circles" />)
  const image = screen.getByRole("img")
  expect(image.querySelectorAll("circle")).toHaveLength(6)
  click(m.all)
  expect(screen.getByText("1 / 2")).toBeTruthy()
  expect(screen.getAllByRole("img")).toHaveLength(2)
  click(m.common)
  click("8")
  click(m.clear)
  expect(screen.getByRole("alert").textContent).toBe(m.empty)
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  click("12")
  expect(screen.getByRole("img").querySelectorAll("text")).toHaveLength(24)
  fireEvent.click(screen.getByLabelText(m.labels))
  fireEvent.click(screen.getByLabelText(m.color))
  expect(screen.getByRole("img").querySelectorAll("text")).toHaveLength(0)
  expect(screen.getByRole("img").querySelectorAll("line")).toHaveLength(12)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "Letter" },
  })
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw new Error("Failed")
  })
  const button = screen.getByRole("button", { name: m.download })
  button.focus()
  click(m.download)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  expect(document.activeElement).toBe(button)
  click(m.download)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "fraction-circles-12-blank-bw-Letter.pdf"
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
it("names the labeled color download after the selected denominators", async () => {
  render(<PrintableFractionCircles messages={m} title="Fraction circles" />)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "fraction-circles-1-2-3-4-6-8-labeled-color-A4.pdf"
    )
  )
})
