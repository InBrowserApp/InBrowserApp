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
import Cloud from "./client"
import { analyze } from "./core/words"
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
test("counts normalized words, excludes numbers and breaks ties in source order", () => {
  expect(
    analyze(
      "Café, GREEN green! 123 cafe\u0301... Green & tea 🫖 Tea. A a",
      "a",
      "en"
    )
  ).toEqual([
    { word: "green", count: 3 },
    { word: "café", count: 2 },
    { word: "tea", count: 2 },
  ])
  expect(analyze("I İ i ı", "İ", "tr")).toEqual([{ word: "ı", count: 2 }])
  expect(analyze("海洋 海洋 海洋 沙滩", "沙滩", "zh-CN")).toEqual([
    { word: "海洋", count: 3 },
  ])
  expect(analyze("ورد ورد شمس", "شمس", "ar")).toEqual([
    { word: "ورد", count: 2 },
  ])
  expect(analyze("123 😀", "", "en")).toEqual([])
  expect(analyze("a".repeat(50001), "", "en")).toBeNull()
  expect(analyze("a", "b".repeat(2001), "en")).toBeNull()
})
function setup() {
  const fillText = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillText,
    fillRect: vi.fn(),
    font: "",
    measureText(this: { font: string }, word: string) {
      const size = parseInt(this.font.split(" ")[1]!)
      const width = word.length * size * 0.6
      return {
        width,
        actualBoundingBoxLeft: width / 2,
        actualBoundingBoxRight: width / 2,
        actualBoundingBoxAscent: 0.8 * size,
        actualBoundingBoxDescent: 0.2 * size,
      }
    },
  } as unknown as CanvasRenderingContext2D)
  render(<Cloud lang="en" messages={m} />)
  return fillText
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("the list matches the image and clearing or excluding words prevents stale output", () => {
  const ink = setup()
  change(m.text, "City park, city trees, city park")
  expect(screen.getByRole("status").textContent).toBe(
    "Showing 3 of 3 distinct words"
  )
  expect(ink.mock.calls.slice(-3).map(([word]) => word)).toEqual([
    "city",
    "park",
    "trees",
  ])
  change(m.ignore, "city park trees")
  expect(screen.getByText(m.noWords)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
    "disabled",
    true
  )
  change(m.ignore, "x".repeat(2001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.text))
  click(m.example)
  change(m.maximum, "10")
  change(m.palette, "forest")
  expect(
    screen.getAllByRole("definition", { hidden: true }).length
  ).toBeLessThanOrEqual(10)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})
test("omits words that cannot fit and retries failed exports", async () => {
  setup()
  change(m.text, "a".repeat(110) + " " + "b".repeat(121) + " third")
  expect(screen.getByRole("status").textContent).toBe(
    "Showing 2 of 3 distinct words"
  )
  const blob = new Blob(["png"])
  vi.mocked(canvasBlob).mockResolvedValueOnce(null).mockResolvedValueOnce(blob)
  click(m.download)
  await screen.findByText(m.failed)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "word-cloud.png")
  )
})

test("unrenderable terms do not consume slots or shrink the remaining cloud", () => {
  const ink = setup()
  change(m.maximum, "10")
  const long = Array.from({ length: 10 }, (_, i) => "x".repeat(121) + i).join(
    " "
  )
  const short = "sun sun sun moon moon stars"
  change(m.text, short)
  const expected = ink.mock.calls.slice(-3)
  change(m.text, (long + " ").repeat(30) + short)
  expect(screen.getByRole("status").textContent).toBe(
    "Showing 3 of 13 distinct words"
  )
  expect(ink.mock.calls.slice(-3)).toEqual(expected)
  change(m.maximum, "60")
  change(m.text, Array.from({ length: 60 }, (_, i) => "sun" + i).join(" "))
  expect(screen.getByRole("status").textContent).toBe(
    "Showing 60 of 60 distinct words"
  )
})
