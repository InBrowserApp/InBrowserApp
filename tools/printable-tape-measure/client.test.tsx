import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { Duplex, PDFDocument, PrintScaling } from "pdf-lib"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { initial, sheet, pageCount, type Settings } from "./core/tape"
import { createTape } from "./core/pdf"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
test("numbers the scale once across every seam, including page breaks", () => {
  const settings = { ...initial, strips: 8 }
  const pages = [sheet(settings, 0), sheet(settings, 1)]
  expect(
    pages.flatMap((p) =>
      p.labels.filter((l) => /^\d+$/.test(l.text)).map((l) => Number(l.text))
    )
  ).toEqual(Array.from({ length: 201 }, (_, i) => i))
  expect(pages.map((p) => p.strokes.filter((s) => s.gray > 0).length)).toEqual([
    6, 1,
  ])
  expect(pages[1]?.labels.map((l) => l.text)).toContain("8 / 8")
  expect(pageCount(24)).toBe(4)
})
test.each([
  ["mm", 249, 1, 250],
  ["half", 49, 5, 250],
  ["sixteenth", 159, 25.4 / 16, 254],
  ["eighth", 79, 25.4 / 8, 254],
] as const)(
  "places %s ticks at the specified distances on both edges",
  (marks, count, step, span) => {
    const page = sheet({ ...initial, marks, strips: 1 }, 0)
    const positions = Array.from(
      page.strokes.at(-1)!.path.matchAll(/M([\d.]+) /g),
      (m) => Number(m[1])
    )
    expect(positions).toHaveLength(2 * count)
    const origin = (page.width - span - 5) / 2
    for (const [i, x] of positions.entries())
      expect(x - origin).toBeCloseTo((Math.floor(i / 2) + 1) * step, 5)
    expect(page.labels.at(-3)?.text).toBe(span === 250 ? "25" : "10")
  }
)
test("creates landscape A4 pages at physical size and requests single-sided printing without scaling", async () => {
  const settings: Settings = { paper: "a4", marks: "half", strips: 7 }
  const doc = await PDFDocument.load(await createTape(settings, "纸尺"))
  expect(doc.getPageCount()).toBe(2)
  expect(doc.getTitle()).toBe("纸尺")
  for (const page of doc.getPages()) {
    expect((page.getWidth() * 25.4) / 72).toBeCloseTo(297, 5)
    expect((page.getHeight() * 25.4) / 72).toBeCloseTo(210, 5)
  }
  const prefs = doc.catalog.getOrCreateViewerPreferences()
  expect(prefs.getPrintScaling()).toBe(PrintScaling.None)
  expect(prefs.getDuplex()).toBe(Duplex.Simplex)
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("previews later sheets, returns to the first on edits and downloads all pages", async () => {
  render(<Client messages={m} title="Tape" />)
  const image = screen.getByRole("img", { name: m.preview })
  expect(image.getAttribute("viewBox")).toBe("0 0 297 210")
  select(m.paper, "letter")
  select(m.marks, "sixteenth")
  select(m.length, "8")
  expect(button(m.previous).disabled).toBe(true)
  fireEvent.click(button(m.next))
  expect(button(m.next).disabled).toBe(true)
  expect(image.textContent).toContain("7 / 8")
  fireEvent.click(button(m.previous))
  expect(image.textContent).toContain("1 / 8")
  fireEvent.click(button(m.next))
  select(m.marks, "eighth")
  expect(button(m.previous).disabled).toBe(true)
  fireEvent.click(button(m.next))
  fireEvent.click(button(m.download))
  expect(button(m.preparing).closest("fieldset")?.disabled).toBe(true)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("tape-80in-1-8in-letter.pdf")
  expect(blob.type).toBe("application/pdf")
  const doc = await PDFDocument.load(await blob.arrayBuffer())
  expect(doc.getPageCount()).toBe(2)
  expect(doc.getPage(1).getSize()).toEqual({
    width: expect.closeTo(792),
    height: expect.closeTo(612),
  })
})
test("keeps options after failure and lets the user retry", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  render(<Client messages={m} title="Tape" />)
  select(m.length, "1")
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenLastCalledWith(
      expect.any(Blob),
      "tape-25cm-1mm-a4.pdf"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
