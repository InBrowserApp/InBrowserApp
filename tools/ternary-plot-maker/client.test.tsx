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
const inspect = (value: string) =>
  fireEvent.change(screen.getByRole("combobox"), { target: { value } })
function renderPlot() {
  render(<Plotter messages={m} lang="en" />)
  return screen.getByRole("img")
}

test("puts pure samples at the vertices and traces each coincident point independently", () => {
  const img = renderPlot()
  expect(img.querySelector("text[textLength]")).toBeTruthy()
  edit("A;1;0;0\nB;0;1;0\nC;0;0;1\nM;2;3;5\nN;20;30;50")
  const points = Array.from(img.querySelectorAll("circle:has(title)"), (el) => [
    Number(el.getAttribute("cx")),
    Number(el.getAttribute("cy")),
  ])
  const base = 62 + 246 * Math.sqrt(3)
  expect(points.slice(0, 3)).toEqual([
    [330, 62],
    [84, base],
    [576, base],
  ])
  expect(points[3]).toEqual(points[4])
  inspect("4")
  expect(img.textContent).toContain("N")
  expect(screen.getAllByRole("row")).toHaveLength(6)
  const guides = img.querySelectorAll("line[stroke-dasharray]")
  expect(guides).toHaveLength(3)
  expect(Number(guides[0]!.getAttribute("y2"))).toBeCloseTo(
    base - (base - 62) * 0.2
  )
  expect(Number(guides[1]!.getAttribute("x2"))).toBeCloseTo(576 - 492 * 0.3)
  expect(Number(guides[2]!.getAttribute("x2"))).toBeCloseTo(453)
  inspect("-1")
  expect(img.querySelector("line[stroke-dasharray]")).toBeNull()
  expect(img.querySelectorAll("circle")).toHaveLength(5)
})

test("keeps data editable through validation errors, clear and restore", () => {
  renderPlot()
  edit("1;1;1\n0;0;0")
  expect(screen.getByRole("alert").textContent).toBe(
    m.zero.replace("{line}", "2")
  )
  expect(screen.queryByRole("img")).toBeNull()
  edit("1;2;3")
  const top = screen.getByLabelText(m.top)
  fireEvent.change(top, { target: { value: "B" } })
  const alert = screen.getByRole("alert")
  expect(alert.textContent).toBe(m.duplicate)
  for (const field of [top, screen.getByLabelText(m.left)]) {
    expect(field.getAttribute("aria-invalid")).toBe("true")
    expect(field.getAttribute("aria-describedby")).toBe(alert.id)
  }
  expect(screen.getByLabelText(m.right).getAttribute("aria-invalid")).toBe(
    "false"
  )
  expect(data().value).toBe("1;2;3")
  fireEvent.change(top, { target: { value: "Sand" } })
  expect(top.hasAttribute("aria-describedby")).toBe(false)
  expect(screen.getByRole("img").textContent).toContain("Sand")
  click(m.clear)
  expect(document.activeElement).toBe(data())
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.example)
  expect(screen.getAllByRole("row")).toHaveLength(7)
  edit("X".repeat(33) + ";1;1;1")
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
})

test("exports the current figure and all rows, protects text fields and allows retry", async () => {
  const img = renderPlot()
  click(m.zoomIn)
  expect(img.parentElement?.style.minWidth).toContain("660px")
  click(m.zoomOut)
  expect(img.parentElement?.style.minWidth).toBe("")
  edit("=1+2;2;3;5\nX;0;1;1")
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "<test> & chart" },
  })
  fireEvent.change(screen.getByLabelText(m.right), {
    target: { value: "@name" },
  })
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  inspect("1")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.svg)
  click(m.csv)
  const [png, svg, csv] = vi.mocked(downloadBlob).mock.calls
  expect(png![1]).toBe("ternary-plot.png")
  expect(await svg![0].text()).toContain("&lt;test&gt; &amp; chart")
  expect(readCsvRows(await csv![0].text())).toEqual([
    [m.sample, m.total, "A (%)", "B (%)", "'@name (%)"],
    ["'=1+2", "10", "20", "30", "50"],
    ["X", "2", "0", "50", "50"],
  ])
})
