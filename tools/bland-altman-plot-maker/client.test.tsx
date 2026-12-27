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
function renderPlot() {
  render(<Plotter messages={m} lang="en" />)
  return screen.getByRole("img")
}

test("tracks source readings, signed limits and outside rows when reversing the difference", () => {
  const svg = renderPlot()
  expect(svg.querySelector("text[textLength]")).toBeTruthy()
  const numbers = () =>
    Array.from(document.querySelectorAll("dd"), (node) => node.textContent)
  expect(numbers()).toEqual(["10", "1", "2", "-2.92", "4.92", "1"])
  const input = field(0).value
  fireEvent.click(screen.getByLabelText("B − A"))
  expect(numbers()).toEqual(["10", "-1", "2", "-4.92", "2.92", "1"])
  expect(field(0).value).toBe(input)
  expect(
    Array.from(
      document.querySelectorAll("tbody tr>*"),
      (node) => node.textContent
    )
  ).toEqual(["10", "74", "68", "71", "-6"])
  expect(svg.querySelectorAll("circle[pointer-events=none]")).toHaveLength(1)
  edit(0, "1 2\n\n3\t")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{row}", "3")
  )
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByRole("table")).toBeNull()
  edit(0, "1 2")
  expect(screen.getByRole("alert").textContent).toBe(m.few)
  click(m.clear)
  expect(document.activeElement).toBe(field(0))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.example)
  expect(field(0).value).toBe(input)
  expect(numbers()[1]).toBe("-1")
})
test("isolates the mean formula from right-to-left text", () => {
  render(<Plotter messages={{ ...m, average: "متوسط الزوج" }} lang="ar" />)
  expect(screen.getByRole("img").textContent).toContain(
    "\u2066(A + B) / 2\u2069"
  )
  edit(0, "9999999.9997 0\n9999999.9998 0\n9999999.9999 0")
  expect(document.querySelectorAll("dd")[1]!.textContent).toBe(
    new Intl.NumberFormat("ar", {
      useGrouping: false,
      maximumFractionDigits: 8,
    }).format(9999999.9998)
  )
})
test("shows coincident limits without duplicate lines and renders dense data", () => {
  const svg = renderPlot()
  edit(0, "3 2\n3 2")
  expect(screen.getByText(m.flat)).toBeTruthy()
  expect(svg.querySelectorAll("line")).toHaveLength(2)
  expect(screen.queryByRole("table")).toBeNull()
  edit(0, "0 0\n".repeat(101) + "2 1")
  expect(svg.querySelectorAll("circle title")).toHaveLength(102)
  expect(screen.getByRole("rowheader").textContent).toBe("102")
})
test("exports identical values for a difference exactly on either limit", async () => {
  renderPlot()
  edit(0, "-0.06 0\n-0.06 0\n0.06 0\n0.19 0\n0.22 0\n0.24 0\n0.67 0")
  for (const [direction, limit, value] of [
    ["A − B", 8, "0.67"],
    ["B − A", 7, "-0.67"],
  ] as const) {
    fireEvent.click(screen.getByLabelText(direction))
    click(m.csv)
    const [blob] = vi.mocked(downloadBlob).mock.calls.at(-1)!
    const row = readCsvRows(await blob.text()).at(-1)!
    expect([row[4], row[limit], row[9]]).toEqual([value, value, "0"])
  }
})
test("recovers from download failures and exports all signed data, even rows within limits", async () => {
  const svg = renderPlot()
  click(m.zoomIn)
  expect(svg.parentElement?.style.minWidth).toContain("760px")
  click(m.zoomOut)
  expect(svg.parentElement?.style.minWidth).toBe("")
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  edit(1, "A & B <test>")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  click(m.svg)
  fireEvent.click(screen.getByLabelText("B − A"))
  click(m.csv)
  const [png, img, table] = vi.mocked(downloadBlob).mock.calls
  expect(png![1]).toBe("bland-altman-plot.png")
  expect(await img![0].text()).toContain("A &amp; B &lt;test&gt;")
  const rows = readCsvRows(await table![0].text())
  expect(rows).toHaveLength(11)
  expect(rows[0]![4]).toBe("B − A")
  expect(rows[1]).toEqual([
    "1",
    "21",
    "20",
    "20.5",
    "-1",
    "-1",
    "2",
    "-4.92",
    "2.92",
    "0",
  ])
  expect(rows[10]).toEqual([
    "10",
    "74",
    "68",
    "71",
    "-6",
    "-1",
    "2",
    "-4.92",
    "2.92",
    "1",
  ])
})
