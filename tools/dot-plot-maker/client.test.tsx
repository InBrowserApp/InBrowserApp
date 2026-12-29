import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { chartPng } from "@workspace/ui/lib/chart-export"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { plot, sample } from "./core/plot"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/lib/chart-export", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/ui/lib/chart-export")>()),
  chartPng: vi.fn(),
}))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("positions repeated decimals and merges frequency rows", () => {
  const raw = plot("−１,５ ; −1,500 0 3", "list", "de")
  expect(raw).toEqual(plot("3 1\n-1,5 1\n0\t1\n\n-1,500 1\n9 0", "pairs", "de"))
  expect(raw).toMatchObject({
    total: 4,
    peak: 2,
    rows: [
      { label: "-1,5", count: 2, x: 36 },
      { label: "0", x: 172 },
      { label: "3", x: 444 },
    ],
  })
})
test("centers a single value and preserves missing integer ticks", () => {
  expect(plot(".5,.5", "list", "en")).toMatchObject({
    rows: [{ count: 2, x: 240 }],
  })
  expect(plot("2 4", "list", "en")).toMatchObject({
    rows: [{ count: 1 }, { label: "3", count: 0 }, { count: 1 }],
  })
  expect(plot(sample.list, "list", "en")).toEqual(
    plot(sample.pairs, "pairs", "en")
  )
})
test("leaves room for adjacent three-digit stack counts", () => {
  const result = plot("0 100\n1 100\n12 1", "pairs", "en")
  if (typeof result === "string") throw new Error(result)
  expect(result.rows[1]!.x - result.rows[0]!.x).toBeGreaterThanOrEqual(48)
})
test("checks input precision, counts, missing cells and density", () => {
  for (const s of ["1.0001", "12345678", "1e3", "abc"])
    expect(plot(s, "list", "en")).toBe("invalid")
  for (const s of ["2\t", "1 2 3", "\t2", "1 -2", "1 1.5", "1 x", "1"])
    expect(plot(s, "pairs", "en")).toBe("invalid")
  expect(plot("1 0", "pairs", "en")).toBe("empty")
  expect(plot("1 100\n1 1", "pairs", "en")).toBe("limit")
  expect(plot(" ".repeat(12001), "list", "en")).toBe("limit")
  expect(plot("1 2 3 4 5 6 ".repeat(84), "list", "en")).toBe("limit")
  expect(plot("1 1.001 4", "list", "en")).toBe("dense")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("keeps the two modes independent, updates marks and copies the table", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const source = screen.getByLabelText(m.input)
  click(m.clear)
  expect(document.activeElement).toBe(source)
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.pairs)
  expect((source as HTMLTextAreaElement).value).toBe("")
  fireEvent.change(source, { target: { value: "1 x" } })
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.change(source, { target: { value: "-2 3" } })
  fireEvent.change(screen.getByLabelText(m.axis), {
    target: { value: "Length" },
  })
  const svg = screen.getByRole("img")
  expect(svg.querySelectorAll("circle")).toHaveLength(3)
  expect(svg.querySelectorAll("text")).toHaveLength(3)
  fireEvent.click(screen.getByRole("checkbox"))
  click(m.crosses)
  expect(svg.querySelectorAll("circle")).toHaveLength(0)
  expect(svg.querySelectorAll("text")).toHaveLength(2)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("Value\tFrequency\n-2\t3\nTotal\t3")
  click(m.list)
  expect((source as HTMLTextAreaElement).value).toBe("")
  click(m.example)
  expect((source as HTMLTextAreaElement).value).toBe(sample.list)
})
test("allows SVG export after a PNG failure", async () => {
  render(<Client lang="en" messages={m} />)
  vi.mocked(chartPng).mockRejectedValueOnce(new Error())
  click("Download PNG")
  await screen.findByText(m.saveError)
  click("Download SVG")
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "dot-plot.svg")
  expect(screen.queryByRole("alert")).toBeNull()
})

test("asks for unambiguous input when commas could be thousands separators", () => {
  for (const text of ["1,000\n1,000\n2,000", "−５，０００.１", "-1,000,000.5"])
    expect(plot(text, "list", "en")).toBe("grouping")
  expect(plot("\u200e-1,000", "list", "he")).toBe("grouping")
  expect(plot("－５，０００", "list", "ja")).toBe("grouping")
  expect(plot("＋１，０００．", "list", "ja")).toBe("grouping")
  expect(plot("1,00,000\n2,00,000", "list", "hi")).toBe("grouping")
  expect(plot("1,000 1,000", "list", "fr")).toMatchObject({ total: 2 })
  expect(plot("1,2,3", "list", "en")).toMatchObject({ total: 3 })
})
test("copies signed localized numbers without direction controls", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.input), {
    target: { value: "-1.5" },
  })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toMatch(/^Value\tFrequency\n-\p{Nd}/u)
})
