import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import { wrap } from "./core/quote"
import m from "./messages/en.json"
vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
test("keeps intentional line breaks and avoids splitting combining sequences or emoji", () => {
  expect(wrap("A B C", (s) => s.length <= 3)).toEqual(["A B", "C"])
  expect(wrap("「甲乙」", (s) => s.length <= 3)).toEqual(["「甲", "乙」"])
  expect(wrap("甲乙「丙」", (s) => s.length <= 3)).toEqual(["甲乙", "「丙」"])
  expect(wrap("Le jour !", (s) => s.length <= 6)).toEqual(["Le", "jour !"])
  expect(wrap("a\u0301b\u0301👩‍🚀", (s) => s.length <= 2)).toEqual([
    "a\u0301",
    "b\u0301",
    "👩‍🚀",
  ])
  expect(wrap("A longword", (s) => s.length <= 3)).toEqual([
    "A",
    "lon",
    "gwo",
    "rd",
  ])
})

function setup() {
  const fillText = vi.fn()
  const ctx = {
    canvas: { width: 1080, height: 1080 },
    fillText,
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    createLinearGradient: () => ({ addColorStop: vi.fn() }),
    measureText(this: { font: string }, line: string) {
      const px = parseFloat(this.font)
      const width = line.length * px * 0.6
      return {
        width,
        actualBoundingBoxLeft: width / 2,
        actualBoundingBoxRight: width / 2,
        actualBoundingBoxAscent: px * 0.8,
        actualBoundingBoxDescent: px * 0.2,
      }
    },
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  render(<Maker lang="en" messages={m} />)
  return ctx
}
const button = (name: string) => screen.getByRole("button", { name })
const change = (el: HTMLElement, value: string) =>
  fireEvent.change(el, { target: { value } })
test("switches artwork, handles unsigned cards and prevents exporting stale text", () => {
  const ctx = setup()
  expect(ctx.fillText.mock.calls.at(-1)?.[0]).toBe(m.source)
  const [text, credit] = screen.getAllByRole("textbox")
  const [font, size] = screen.getAllByRole("combobox")
  change(text!, "Test\nlines")
  change(credit!, "")
  expect(ctx.fillText.mock.calls.slice(-2).map((x) => x[0])).toEqual([
    "Test",
    "lines",
  ])
  fireEvent.click(screen.getByLabelText(m.ink))
  fireEvent.click(screen.getByLabelText(m.paper))
  change(font!, "sans")
  change(size!, "story")
  expect(screen.getByRole("img").getAttribute("height")).toBe("1920")
  change(text!, "a\n".repeat(50))
  screen.getByText(m.long)
  change(text!, "a".repeat(801))
  screen.getByText(m.long)
  change(text!, "hello")
  change(credit!, "a".repeat(161))
  screen.getByText(m.long)
  expect(button(m.download)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(text)
  fireEvent.click(button(m.example))
  expect(screen.getByRole("img")).toBeTruthy()
})
test("shows failure without a canvas context", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
  render(<Maker lang="en" messages={m} />)
  screen.getByText(m.failed)
})
test("retries a failed PNG export", async () => {
  setup()
  const png = new Blob(["ok"])
  vi.mocked(canvasBlob).mockResolvedValueOnce(null).mockResolvedValueOnce(png)
  fireEvent.click(button(m.download))
  await screen.findByText(m.failed)
  fireEvent.click(button(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "quote.png")
  )
})

test("keeps punctuation with the preceding character on wrapped lines", () => {
  expect(wrap("甲乙丙。", (s) => s.length <= 3)).toEqual(["甲乙", "丙。"])
})
test("keeps explicit blank lines between paragraphs", () => {
  const ctx = setup()
  const [text, credit] = screen.getAllByRole("textbox")
  change(credit!, "")
  const original = HTMLElement.prototype.matches
  vi.spyOn(HTMLElement.prototype, "matches").mockImplementation(function (
    this: HTMLElement,
    selector
  ) {
    return selector === ":dir(rtl)"
      ? this.textContent === "مرحبا!"
      : original.call(this, selector)
  })
  change(text!, "Hello!\n\nمرحبا!")
  expect(ctx.fillText.mock.calls.slice(-3).map((x) => x[0])).toEqual([
    "Hello!",
    "",
    "مرحبا!",
  ])
  expect(ctx).toHaveProperty("direction", "rtl")
})
