import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { PDFDocument, PrintScaling } from "pdf-lib"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { initial, layout } from "./core/layout"
import { createWorksheet } from "./core/pdf"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
test("spans C to C without a black key after E or B", () => {
  for (const octaves of [1, 2, 3] as const) {
    const sheet = layout({ ...initial, octaves, labels: "sharps" })
    const white = sheet.keys.filter((k) => !k.dark && k.label)
    const black = sheet.keys.filter((k) => k.dark && k.label)
    expect(white.map((k) => k.label).join("")).toBe(
      "CDEFGAB".repeat(octaves) + "C"
    )
    expect(black.map((k) => k.label).join("")).toBe(
      "C#D#F#G#A#".repeat(octaves)
    )
    expect(sheet.keys).toHaveLength((12 * octaves + 1) * sheet.count)
    expect(
      black.map((k) =>
        Math.round((k.x + k.width / 2 - white[0]!.x) / white[0]!.width)
      )
    ).toEqual(
      Array.from({ length: octaves }, (_, i) =>
        [1, 2, 4, 5, 6].map((n) => n + 7 * i)
      ).flat()
    )
  }
})
test("draws a one-page A4 sheet of blank outlined keys", async () => {
  const sheet = layout({ ...initial, outline: true, labels: "blank" })
  expect(sheet.keys.every((k) => !k.label && !k.dark)).toBe(true)
  const pdf = await PDFDocument.load(await createWorksheet(sheet, "Piano"))
  expect(pdf.getPageCount()).toBe(1)
  expect(pdf.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
  expect(pdf.getPage(0).getWidth()).toBeCloseTo((210 * 72) / 25.4)
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("previews the first reference or every diagram, then exports Letter", async () => {
  render(<Client messages={m} title="Piano" />)
  const image = screen.getByRole("img", { name: m.preview })
  expect(image.textContent).toBe("CDEFGABCDEFGABC")
  select(m.octaves, "1")
  select(m.labels, "blank")
  const first = screen.getByLabelText<HTMLInputElement>(m.first)
  expect(first.disabled).toBe(true)
  expect(image.textContent).toBe("")
  select(m.labels, "flats")
  expect(first.checked).toBe(true)
  fireEvent.click(first)
  fireEvent.click(screen.getByLabelText(m.outline))
  expect(image.textContent).toBe("CDEFGABCDbEbGbAbBb".repeat(8))
  select(m.paper, "letter")
  fireEvent.click(button(m.download))
  expect(button(m.preparing).getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(button(m.preparing))
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("piano-1oct-flats-outline-letter.pdf")
  const doc = await PDFDocument.load(await blob.arrayBuffer())
  expect(doc.getPage(0).getSize()).toEqual({
    width: expect.closeTo(612),
    height: expect.closeTo(792),
  })
})
test("can retry failed downloads and export a blank sheet", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  render(<Client messages={m} title="Piano" />)
  select(m.labels, "sharps")
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  select(m.labels, "blank")
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenLastCalledWith(
      expect.any(Blob),
      "piano-2oct-blank-a4.pdf"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
