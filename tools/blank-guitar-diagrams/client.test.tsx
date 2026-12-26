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
test.each([false, true])(
  "mirrors chord strings while keeping fret one at the top (left %s)",
  (left) => {
    const page = layout({ ...initial, left })
    const [first, last] = [page.labels[0]!, page.labels[5]!]
    expect(first.text).toBe("1")
    expect(last.text).toBe("6")
    expect(first.x < last.x).toBe(left)
    expect(first.y).toBeCloseTo(last.y)
    const nut = page.lines.find((l) => l.weight === 1)!
    expect(nut.y1).toBe(nut.y2)
    const frets = page.labels.slice(6, 11)
    expect(frets.map((l) => l.text)).toEqual(["1", "2", "3", "4", "5"])
    expect(frets[0]!.y).toBeGreaterThan(nut.y1)
    expect(frets[4]!.y).toBeLessThan(first.y)
    expect(page.lines.filter((l) => l.weight === 1)).toHaveLength(page.count)
    expect(page.dots).toHaveLength(0)
  }
)
test.each([false, true])(
  "keeps the high string at the top and the position dots below the correct frets (left %s)",
  (left) => {
    const page = layout({
      ...initial,
      style: "neck",
      strings: 8,
      frets: 12,
      start: 13,
      left,
    })
    const strings = page.labels.slice(0, 8)
    expect(strings[0]!.y).toBeLessThan(strings[7]!.y)
    expect(page.lines.some((l) => l.weight === 1)).toBe(false)
    const frets = page.labels.slice(8, 20)
    expect(frets[0]!.text).toBe("13")
    expect(frets[11]!.text).toBe("24")
    expect(frets[0]!.x > frets[11]!.x).toBe(left)
    expect(page.dots).toHaveLength(6 * page.count)
    for (const [i, fret] of [15, 17, 19, 21].entries()) {
      expect(page.dots[i]!.x).toBeCloseTo(frets[fret - 13]!.x)
      expect(page.dots[i]!.y).toBeGreaterThan(strings[7]!.y)
    }
    expect((page.dots[4]!.x + page.dots[5]!.x) / 2).toBeCloseTo(frets[11]!.x)
  }
)
test("keeps all grids and name lines inside the printable margins", () => {
  for (const paper of ["a4", "letter"] as const) {
    for (const style of ["neck", "chords"] as const) {
      for (const strings of [4, 8]) {
        for (const size of ["large", "compact"] as const) {
          const page = layout({
            ...initial,
            paper,
            style,
            strings,
            size,
            start: 0,
            numbers: false,
            frets: style === "chords" ? 6 : 24,
          })
          expect(page.count).toBeGreaterThan(0)
          expect(
            page.lines.every(
              (l) =>
                l.x1 >= 12 &&
                l.x2 <= page.width - 12 &&
                l.y1 >= 12 &&
                l.y2 <= page.height - 12 &&
                l.weight < 1
            )
          ).toBe(true)
          expect(page.dots).toHaveLength(0)
          expect(page.labels).toHaveLength(0)
        }
      }
    }
  }
})
test("exports a titled portrait page without print scaling", async () => {
  const doc = await PDFDocument.load(
    await createWorksheet(layout(initial), "指板图")
  )
  expect(doc.getPageCount()).toBe(1)
  expect(doc.getTitle()).toBe("指板图")
  expect((doc.getPage(0).getWidth() * 25.4) / 72).toBeCloseTo(210)
  expect((doc.getPage(0).getHeight() * 25.4) / 72).toBeCloseTo(297)
  expect(doc.catalog.getOrCreateViewerPreferences().getPrintScaling()).toBe(
    PrintScaling.None
  )
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const toggle = (name: string) => fireEvent.click(screen.getByLabelText(name))
test("remembers the preferred range when switching diagram types, then downloads a mirrored Letter page", async () => {
  render(<Client messages={m} title="Guitar" />)
  const image = screen.getByRole("img", { name: m.preview })
  const start = screen.getByLabelText<HTMLSelectElement>(m.start)
  expect(screen.getByText(m.rightGuide)).toBeTruthy()
  toggle(m.left)
  expect(screen.getByText(m.leftGuide)).toBeTruthy()
  select(m.strings, "7")
  select(m.frets, "6")
  select(m.start, "19")
  select(m.style, "neck")
  expect(screen.getByText(m.mirrorGuide)).toBeTruthy()
  expect(start.value).toBe("13")
  select(m.frets, "24")
  expect(start.value).toBe("1")
  expect(image.querySelectorAll("circle").length).toBeGreaterThan(0)
  select(m.style, "chords")
  expect(start.value).toBe("19")
  select(m.style, "neck")
  select(m.size, "compact")
  select(m.paper, "letter")
  expect(image.getAttribute("viewBox")).toBe("0 0 215.9 279.4")
  fireEvent.click(button(m.download))
  expect(button(m.preparing).closest("fieldset")?.disabled).toBe(true)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("guitar-neck-7s-frets-1-24-left-letter.pdf")
  expect(blob.type).toBe("application/pdf")
  const doc = await PDFDocument.load(await blob.arrayBuffer())
  expect(doc.getPage(0).getSize()).toEqual({
    width: expect.closeTo(612),
    height: expect.closeTo(792),
  })
})
test("supports an unmarked neck with or without string numbers", async () => {
  render(<Client messages={m} title="Guitar" />)
  select(m.style, "neck")
  expect(screen.getByText(m.neckGuide)).toBeTruthy()
  select(m.start, "0")
  const image = screen.getByRole("img", { name: m.preview })
  expect(screen.getByText(m.unmarkedGuide)).toBeTruthy()
  expect(image.querySelector("circle")).toBeNull()
  expect(image.textContent).toContain("123456")
  toggle(m.numbers)
  expect(image.textContent).toBe("")
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "guitar-neck-6s-12f-unmarked-right-a4.pdf"
    )
  )
})
test("keeps options after failure and lets the user retry", async () => {
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  render(<Client messages={m} title="Guitar" />)
  select(m.strings, "8")
  fireEvent.click(button(m.download))
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenLastCalledWith(
      expect.any(Blob),
      "guitar-chords-8s-frets-1-5-right-a4.pdf"
    )
  )
  expect(screen.queryByRole("alert")).toBeNull()
})
