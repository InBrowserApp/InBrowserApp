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
const data = () => screen.getByLabelText<HTMLTextAreaElement>(m.data)
const edit = (value: string) => fireEvent.change(data(), { target: { value } })
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
function renderPlot() {
  render(<Plotter messages={m} lang="en" />)
  return screen.getByRole("img")
}

test("renders a north-up rose, changes sectors and counts all-calm readings", () => {
  const img = renderPlot()
  expect(img.querySelector("text[textLength]")).toBeTruthy()
  expect(img.querySelectorAll("line")).toHaveLength(8)
  expect(img.querySelectorAll("circle")).toHaveLength(6)
  expect(screen.getAllByRole("row")).toHaveLength(11)
  change(m.sectors, "16")
  expect(img.querySelectorAll("line")).toHaveLength(16)
  expect(screen.getAllByRole("row")).toHaveLength(19)
  edit(";0\n;0.5")
  expect(img.querySelectorAll("path")).toHaveLength(0)
  expect(img.textContent).toContain("100%")
  edit("0;1")
  const north = img.querySelector("path")!.getAttribute("d")!.split(" ")
  expect(Number(north[7])).toBe(224)
  expect(Number(north[5])).toBeLessThan(120)
})

test("preserves data on validation errors and restores the example with its settings", () => {
  renderPlot()
  edit("22;1\n;2")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{line}", "2")
  )
  expect(screen.queryByRole("img")).toBeNull()
  edit("0;2")
  change(m.high, "3")
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(data().value).toBe("0;2")
  change(m.high, "5")
  change(m.middle, "2")
  change(m.below, "0")
  change(m.unit, "kn")
  expect(screen.getByRole("img").textContent).toContain("v (kn)")
  expect(screen.getByRole("img").textContent).toContain("0 < v < 2")
  change(m.sectors, "16")
  click(m.clear)
  expect(document.activeElement).toBe(data())
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.example)
  expect(screen.getAllByRole("row")).toHaveLength(11)
  expect(screen.getByRole("img").textContent).toContain("v (m/s)")
  expect(screen.getByRole("img").textContent).toContain("v ≥ 6")
})

test("exports a labeled plot and frequency table including calms after retry", async () => {
  const img = renderPlot()
  click(m.zoomIn)
  expect(img.parentElement?.style.minWidth).toContain("700px")
  click(m.zoomOut)
  expect(img.parentElement?.style.minWidth).toBe("")
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  change(m.title, "Station <A> & B")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  click(m.svg)
  click(m.csv)
  const [png, svg, csv] = vi.mocked(downloadBlob).mock.calls
  expect(png![1]).toBe("wind-rose.png")
  expect(await svg![0].text()).toContain("Station &lt;A&gt; &amp; B")
  const rows = readCsvRows(await csv![0].text())
  expect(rows[7]).toEqual(["W", "270", "1", "2", "2", "5", "25"])
  expect(rows[9]).toEqual(["Calm (v < 1 m/s)", "", "", "", "", "2", "10"])
  expect(rows[10]).toEqual(["Total", "", "7", "7", "4", "20", "100"])
})

test("draws rare winds above the calm disk at their actual radial lengths", () => {
  const img = renderPlot()
  edit("0;1\n".repeat(399) + "90;6")
  const east = img.querySelectorAll("path")[1]!
  expect(east.textContent).toContain("0.25%")
  expect(Number(east.getAttribute("d")!.split(" ")[7])).toBeCloseTo(54.425, 6)
  expect(east.getAttribute("stroke")).toBe(east.getAttribute("fill"))
  const disk = img.querySelector("circle[fill='#f1f5f9']")!
  expect(
    disk.compareDocumentPosition(east) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy()
})
