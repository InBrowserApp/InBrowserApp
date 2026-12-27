import { analyze, density, sample, type Options } from "./core/plot"
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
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
const bare: Options = { names: false, delimiter: "auto" }
const named: Options = { ...bare, names: true }
const toggle = (name: string) => fireEvent.click(screen.getByLabelText(name))

test("keeps independent columns, ignores empty cells and preserves zero", () => {
  expect(
    analyze('sep=;\n"A; B";C\n−1,5;0\n;2,5\n3,25;', "de", named)
  ).toMatchObject({
    groups: [
      { name: "A; B", values: [-15000, 32500] },
      { name: "C", values: [0, 25000] },
    ],
  })
  expect(analyze("1,5\n2,5", "fr", bare)).toMatchObject({
    groups: [{ name: "A", values: [15000, 25000] }],
  })
  expect(
    analyze("1,5\n2,5", "fr", { ...bare, delimiter: "comma" })
  ).toMatchObject({
    groups: [{ values: [10000, 20000] }, { values: [50000, 50000] }],
  })
  expect(analyze("٣٫١\t−٤\n٥\t٧", "ar", bare)).toMatchObject({
    groups: [{ values: [31000, 50000] }, { values: [-40000, 70000] }],
  })
  expect(analyze("２．５,０", "en", bare)).toMatchObject({
    groups: [{ values: [25000] }, { values: [0] }],
  })
})
test("validates group names, shape, size, decimal places and source coordinates", () => {
  for (const src of ["", "1;\n3;", "sep=;\n\n"])
    expect(analyze(src, "en", bare).kind).toBe("empty")
  expect(analyze("A;B", "en", named).kind).toBe("empty")
  for (const header of ["A;", "A; A ", "A;" + "z".repeat(25)])
    expect(analyze(header + "\n1;2", "en", named).kind).toBe("labels")
  expect(analyze('"open', "en", bare).kind).toBe("format")
  expect(analyze("1;2\n3", "en", bare).kind).toBe("shape")
  for (const src of ["0".repeat(65001), "1;2;3;4;5;6;7", "1\n".repeat(501)])
    expect(analyze(src, "en", bare).kind).toBe("limit")
  for (const token of ["1e3", "1.12345", "1,000", "1000000000", "x"])
    expect(analyze("sep=;\nA;B\n\n1;" + token, "en", named)).toEqual({
      kind: "invalid",
      row: 4,
      column: 2,
    })
})
test("interpolates exact quartiles and mirrors a Gaussian sample estimate", () => {
  const result = analyze("1;0\n2;0\n3;0\n4;", "en", bare)
  if (result.kind !== "valid") throw Error()
  const a = result.groups[0]!
  expect(a).toMatchObject({ q1: 17500, median: 25000, q3: 32500, count: 4 })
  expect(a.base / 10000).toBeCloseTo(Math.sqrt(5 / 3) / 4 ** 0.2, 12)
  const levels = density(a, 1)
  expect(levels[0]).toBeCloseTo(levels.at(-1)!, 12)
  expect(levels[(levels.length - 1) / 2]).toBe(1)
  expect(density(result.groups[1]!, 1)).toEqual([])
  expect(density(a, 2)[0]).toBeGreaterThan(density(a, 1)[0]!)
})
test("preserves small differences at large offsets and resolves narrow peaks", () => {
  const result = analyze("999999999.9998\n999999999.9999", "en", bare)
  if (result.kind !== "valid") throw Error()
  const group = result.groups[0]!
  expect(group.q1).toBe(9999999999998.25)
  expect(group.base).toBeCloseTo(Math.SQRT1_2 * 2 ** -0.2, 12)
  const sparse = analyze("0\n".repeat(499) + "1", "en", bare)
  if (sparse.kind !== "valid") throw Error()
  const levels = density(sparse.groups[0]!, 0.5)
  expect(levels.length).toBeGreaterThan(1000)
  expect(levels[0]).toBe(1)
  expect(levels.at(-1)).toBeCloseTo(1 / 499, 10)
})
test("adjusts smoothing and points, reports invalid cells and restores the example", () => {
  render(<Plotter messages={m} lang="en" />)
  const chart = screen.getByRole("img")
  const outline = () => chart.querySelector("path")?.getAttribute("d")
  const first = outline()
  expect(chart.querySelectorAll("path")).toHaveLength(3)
  expect(chart.querySelectorAll("circle")).toHaveLength(42)
  expect(chart.querySelector("text")?.hasAttribute("textLength")).toBe(true)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "0.5" } })
  expect(outline()).not.toBe(first)
  expect(chart.textContent).toContain("0.5×")
  toggle(m.points)
  expect(chart.querySelectorAll("circle")).toHaveLength(3)
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "Results" },
  })
  expect(chart.getAttribute("aria-label")).toBe("Results")
  click(m.zoomIn)
  click(m.zoomOut)
  edit("1;2\n2;x")
  expect(screen.getByRole("alert").textContent).toContain("row 2, column 2")
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "tab" } })
  toggle(m.names)
  edit("Sale\tSale\n1\t2")
  expect(screen.getByRole("alert").textContent).toContain(m.labels)
  edit("Sale\n-2")
  expect(screen.getByRole("img").querySelector("path")).toBeNull()
  expect(screen.getByRole("table").textContent).toContain("Sale")
  expect(screen.getByRole("table").textContent).toContain("—")
  click(m.clear)
  expect(screen.getByRole("status").textContent).toContain(m.empty)
  click(m.example)
  expect(data().value).toBe(sample)
  expect(data().selectionEnd).toBe(sample.length)
  expect(screen.getByRole("img").querySelector("path")?.getAttribute("d")).toBe(
    first
  )
})
test("recovers after a failed download", async () => {
  render(<Plotter messages={m} lang="en" />)
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toContain(m.failed)
  toggle(m.points)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "violin-plot.png"
    )
  )
  click(m.svg)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "violin-plot.svg")
})

test("clarifies decimal commas before an explicit CSV separator change", () => {
  render(<Plotter messages={m} lang="de" />)
  toggle(m.names)
  edit("A,B\n1,2\n3,4")
  expect(screen.getByRole("status").textContent).toBe(m.csvHint)
  expect(screen.getByRole("table").textContent).toContain("1,2")
  expect(screen.getByRole("img").querySelectorAll("path")).toHaveLength(1)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "comma" } })
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByRole("img").querySelectorAll("path")).toHaveLength(2)
  expect(screen.getAllByRole("rowheader").map((e) => e.textContent)).toEqual([
    "A",
    "B",
  ])
})
