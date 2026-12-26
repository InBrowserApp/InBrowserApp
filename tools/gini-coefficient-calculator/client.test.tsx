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
import Calculator from "./client"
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
const mode = (name: string) => fireEvent.click(screen.getByLabelText(name))
const data = () => screen.getByLabelText<HTMLTextAreaElement>(m.data)
const edit = (value: string) => fireEvent.change(data(), { target: { value } })
test("remembers both inputs, handles zero totals and identifies the invalid row", () => {
  render(<Calculator messages={m} lang="en" />)
  expect(screen.getByText("0.52")).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(11)
  edit("1;2;3")
  mode(m.grouped)
  expect(screen.getByText(m.groupedHint)).toBeTruthy()
  edit("2;1\n3;0.5")
  expect(screen.getByRole("alert").textContent).toBe(
    m.pair.replace("{line}", "2")
  )
  expect(screen.queryByRole("img")).toBeNull()
  edit("0;2")
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  mode(m.raw)
  expect(data().value).toBe("1;2;3")
  edit(Array.from({ length: 36 }, (_, i) => i).join("\n"))
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(0)
  click(m.clear)
  expect(document.activeElement).toBe(data())
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.example)
  expect(screen.getByText("0.52")).toBeTruthy()
})
test("exports the underlying curve, zooms and recovers after a failed PNG", async () => {
  render(<Calculator messages={m} lang="en" />)
  const img = screen.getByRole("img")
  expect(img.querySelector("text")?.getAttribute("textLength")).toBeTruthy()
  expect(img.querySelector("polyline")?.getAttribute("points")).toBe(
    "110,550 206,550 398,454 494,358 590,70"
  )
  click(m.zoomIn)
  expect(img.parentElement?.style.minWidth).toContain("640px")
  click(m.zoomOut)
  expect(img.parentElement?.style.minWidth).toBe("")
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.svg)
  click(m.csv)
  const [png, svg, csv] = vi.mocked(downloadBlob).mock.calls
  expect(png![1]).toBe("lorenz-curve.png")
  expect(await svg![0].text()).toContain("110,550 206,550")
  expect(readCsvRows(await csv![0].text()).slice(1)).toEqual([
    ["", "0", "0", "0", "0", "0"],
    ["0", "1", "1", "0", "20", "0"],
    ["10", "2", "3", "20", "60", "20"],
    ["20", "1", "4", "40", "80", "40"],
    ["60", "1", "5", "100", "100", "100"],
  ])
})

test("exports integer percentages cleanly without rounding tiny positive shares to zero", async () => {
  render(<Calculator messages={m} lang="en" />)
  async function firstPoint(value: string) {
    edit(value)
    click(m.csv)
    const [blob] = vi.mocked(downloadBlob).mock.calls.at(-1)!
    return readCsvRows(await blob.text())[2]!.slice(-2)
  }
  expect(await firstPoint("29;71")).toEqual(["50", "29"])
  const [, small] = await firstPoint("0.000001;999999999999")
  expect(Number(small)).toBeGreaterThan(0)
})
