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
import { strips, defaults, common, denominators } from "./core/strips"
import { createPdf } from "./core/pdf"
import PrintableFractionStrips from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("aligns equivalent parts and preserves row colors independent of selection order", () => {
  const all = strips({ ...defaults, selected: denominators })
  expect(all.height).toBe(240)
  expect(all.texts).toHaveLength(155)
  const wall = strips({ ...defaults, selected: [6, 2, 4] })
  expect(wall.bands.map((row) => row.n)).toEqual([1, 2, 4, 6])
  expect(wall.bands[3]?.fill).toEqual(all.bands[5]?.fill)
  for (const y of [20, 40, 60])
    expect(wall.lines).toContainEqual([90, y, 90, y + 20])
  expect(wall.lines).toContainEqual([45, 40, 45, 60])
})
it("exports a single vector page with the selected dimensions", async () => {
  for (const paper of ["A4", "Letter"] as const) {
    const wall = strips({
      ...defaults,
      labels: paper === "A4",
      color: paper === "A4",
    })
    const doc = await PDFDocument.load(await createPdf(wall, paper, "分数条"))
    expect(doc.getPageCount()).toBe(1)
    expect(doc.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
      PrintScaling.None
    )
    expect(doc.getTitle()).toBe("分数条")
    const { width, height } = doc.getPage(0).getSize()
    expect([width, height]).toEqual(PageSizes[paper])
  }
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
it("switches presets, blocks an empty selection and recovers from a failed download", async () => {
  render(<PrintableFractionStrips messages={m} title="Fraction strips" />)
  const image = screen.getByRole("img")
  expect(image.querySelectorAll("rect")).toHaveLength(8)
  click(m.all)
  expect(image.querySelectorAll("rect")).toHaveLength(12)
  click(m.common)
  for (const n of common) click(String(n))
  expect(screen.getByRole("alert").textContent).toBe(m.empty)
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  click("12")
  expect(image.querySelectorAll("text")).toHaveLength(25)
  fireEvent.click(screen.getByLabelText(m.labels))
  fireEvent.click(screen.getByLabelText(m.color))
  expect(image.querySelectorAll("text,rect")).toHaveLength(0)
  expect(image.querySelectorAll("line")).toHaveLength(17)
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
    "fraction-strips-12-blank-bw-Letter.pdf"
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
