import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Plotter from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/lib/chart-export", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/ui/lib/chart-export")>()),
  chartPng: vi
    .fn()
    .mockRejectedValueOnce(Error("failed"))
    .mockResolvedValue(new Blob(["png"], { type: "image/png" })),
}))
beforeEach(() => {
  const proto = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(proto, "getComputedTextLength")
    .mockReturnValueOnce(1000)
    .mockReturnValue(32)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const field = (i: number) =>
  screen.getAllByRole<HTMLTextAreaElement>("textbox")[i]!
const edit = (i: number, value: string) =>
  fireEvent.change(field(i), { target: { value } })
const mode = (name: string) => fireEvent.click(screen.getByLabelText(name))
function renderPlot() {
  render(<Plotter messages={m} lang="en" />)
  return screen.getByRole("img")
}

test("switches comparisons without losing either input or drawing a stale plot", () => {
  const img = renderPlot()
  expect(img.querySelector("text[textLength]")).toBeTruthy()
  expect(img.querySelectorAll("circle")).toHaveLength(10)
  mode(m.two)
  expect(screen.getByText(m.twoHint)).toBeTruthy()
  expect(img.querySelectorAll("circle")).toHaveLength(7)
  expect(screen.getByText("3.6")).toBeTruthy()
  const first = field(0).value
  click(m.clear + " · " + m.b)
  expect(document.activeElement).toBe(field(1))
  expect(field(1).value).toBe("")
  expect(field(0).value).toBe(first)
  click(m.example + " · " + m.b)
  expect(field(1).value).toBe("2 4 5 7 8 10")
  edit(1, "2;bad")
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{index}", "2")
  )
  mode(m.normal)
  expect(screen.getByRole("img")).toBeTruthy()
  mode(m.two)
  expect(field(1).value).toBe("2;bad")
  mode(m.normal)
  click(m.clear)
  expect(document.activeElement).toBe(field(0))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  edit(0, "4")
  expect(screen.getByRole("alert").textContent).toBe(m.empty)
  edit(0, "2 ".repeat(2001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  click(m.clear)
  click(m.example)
  expect(screen.getByRole("img")).toBeTruthy()
})

test("pages through dense plots, resets on edits and omits degenerate lines", async () => {
  const img = renderPlot()
  edit(0, Array.from({ length: 101 }, (_, i) => i).join(" "))
  click(m.next)
  expect(screen.getAllByRole("row")[1]!.querySelector("th")!.textContent).toBe(
    "11"
  )
  click(m.previous)
  expect(screen.getAllByRole("row")[1]!.querySelector("th")!.textContent).toBe(
    "1"
  )
  click(m.next)
  edit(0, "2;2;2;2;5")
  expect(screen.getByText(m.flat)).toBeTruthy()
  expect(img.querySelectorAll("line")).toHaveLength(0)
  expect(screen.getAllByRole("row")).toHaveLength(6)
  click(m.csv)
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(readCsvRows(await blob.text())[1]!.at(-1)).toBe("")
})

test("exports both sets of pairs and recovers after a failed image download", async () => {
  const img = renderPlot()
  click(m.zoomIn)
  expect(img.parentElement?.style.minWidth).toContain("720px")
  click(m.zoomOut)
  expect(img.parentElement?.style.minWidth).toBe("")
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  edit(1, "Batch <1> & A")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  click(m.svg)
  click(m.csv)
  mode(m.two)
  click(m.csv)
  const [png, svg, normal, two] = vi.mocked(downloadBlob).mock.calls
  expect(png![1]).toBe("normal-qq-plot.png")
  expect(await svg![0].text()).toContain("Batch &lt;1&gt; &amp; A")
  expect(readCsvRows(await normal![0].text())[5]).toEqual([
    "5",
    "50",
    "0",
    "6",
    "6",
  ])
  expect(two![1]).toBe("two-sample-qq-plot.csv")
  expect(readCsvRows(await two![0].text())[2]).toEqual(["2", "20", "3.6", "4"])
})
