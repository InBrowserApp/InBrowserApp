import { analyze, scale, paint, type Options } from "./core/grid"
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
const bare: Options = { columns: false, rows: false, delimiter: "auto" }
const named: Options = { columns: true, rows: true, delimiter: "auto" }

test("handles decimal commas, headers, directive and missing values", () => {
  expect(analyze('sep=;\n;"A; B";C;D\n\nK;−0,8;;0', "de", named)).toMatchObject(
    {
      horizontal: ["A; B", "C", "D"],
      vertical: ["K"],
      grid: [[-8000, null, 0]],
      low: -8000,
      high: 0,
    }
  )
  expect(analyze("٣٫١\t−٤\t١٢", "ar", bare)).toMatchObject({
    grid: [[31000, -40000, 120000]],
  })
  expect(analyze("２,０,１．５", "en", bare)).toMatchObject({
    horizontal: ["1", "2", "3"],
    vertical: ["1"],
    grid: [[20000, 0, 15000]],
  })
  expect(analyze('X,Y\n"a;b",5', "en", named)).toMatchObject({
    vertical: ["a;b"],
  })
  expect(
    analyze("1,22\n4,33", "de", { ...bare, delimiter: "semi" })
  ).toMatchObject({ grid: [[12200], [43300]] })
  expect(analyze("1,2;3,4", "fr", bare)).toMatchObject({
    grid: [[12000, 34000]],
  })
})

test("preserves missing observations in a single column", () => {
  expect(analyze("1\n\n3\n", "en", bare)).toMatchObject({
    grid: [[10000], [null], [30000]],
    vertical: ["1", "2", "3"],
  })
  expect(
    analyze("Value\r\n\r\n0\r\n", "en", { ...bare, columns: true })
  ).toMatchObject({
    grid: [[null], [0]],
    horizontal: ["Value"],
  })
  expect(analyze("sep=;\n\n", "en", named).kind).toBe("empty")
})
test("resolves ambiguous punctuation using the entire grid", () => {
  expect(analyze("City,Sales;2025\nA,12\nB,34", "en", named)).toMatchObject({
    grid: [[120000], [340000]],
    horizontal: ["Sales;2025"],
  })
  expect(
    analyze("Price, €;Mass, kg\n1,2;3,4\n2,4;5,6", "de", {
      ...bare,
      columns: true,
    })
  ).toMatchObject({
    grid: [
      [12000, 34000],
      [24000, 56000],
    ],
  })
})
test("rejects malformed grids and retains input positions", () => {
  for (const text of ["", "sep=;\n\n", ";;"])
    expect(analyze(text, "en", bare).kind).toBe("empty")
  expect(analyze('"hi', "en", bare).kind).toBe("format")
  for (const text of ["A", "A;B", "A;B\nK;1;2"])
    expect(analyze(text, "en", named).kind).toBe("shape")
  const long = "x".repeat(25)
  for (const text of ["A;\nY;1", long + ";B\nY;1", ";B\n" + long + ";1"])
    expect(analyze(text, "en", named).kind).toBe("labels")
  for (const text of [
    "1".repeat(40001),
    "1;".repeat(24) + "2",
    "1\n".repeat(25),
  ])
    expect(analyze(text, "en", bare).kind).toBe("limit")
  for (const num of ["?", "1.11111", "1000000000", "4e5", "1 000", "1,234"]) {
    expect(analyze("sep=;\n;X;Y\n\nA;2;" + num, "en", named)).toEqual({
      kind: "invalid",
      row: 4,
      column: 3,
    })
  }
})
test("scales exact units across groups, even with entirely empty columns", () => {
  const data = analyze(
    "999999999.9997;999999999.9998;999999999.9999;\n;;;\n0;0;0;",
    "en",
    bare
  )
  if (data.kind !== "valid") throw Error(data.kind)
  expect(scale(data, "row").levels).toEqual([
    [0, 0.5, 1, null],
    [null, null, null, null],
    [0.5, 0.5, 0.5, null],
  ])
  expect(scale(data, "column").levels).toEqual([
    [1, 1, 1, null],
    [null, null, null, null],
    [0, 0, 0, null],
  ])
  expect(scale(data, "global").global).toEqual([0, 9999999999999])
  const values = analyze("-8;0;12", "en", bare)
  if (values.kind !== "valid") throw Error(values.kind)
  expect(scale(values, "zero")).toEqual({
    levels: [[1 / 6, 0.5, 1]],
    global: [-120000, 120000],
  })
  expect(paint(0, true)).toEqual({ fill: "rgb(166,63,5)", ink: "white" })
  expect(paint(0.5, true)).toEqual({ fill: "rgb(249,247,239)", ink: "black" })
  expect(paint(1, false)).toEqual({ fill: "rgb(13,66,131)", ink: "white" })
})
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
const toggle = (name: string) => fireEvent.click(screen.getByLabelText(name))
test("recomputes the chart, maintains original values and restores the example", () => {
  render(<Plotter messages={m} lang="en" />)
  const chart = screen.getByRole("img")
  expect(chart.querySelectorAll("path")).toHaveLength(2)
  expect(chart.querySelector("text")?.hasAttribute("textLength")).toBe(true)
  screen.getByText(m.note)
  select(m.scale, "column")
  expect(chart.textContent).toContain(m.minimum)
  select(m.scale, "row")
  expect(chart.textContent).toContain(m.maximum)
  select(m.scale, "zero")
  expect(chart.textContent).toContain("-12")
  expect(screen.queryByText(m.note)).toBeNull()
  toggle(m.show)
  expect(chart.textContent).not.toContain("-8")
  expect(screen.getByRole("table", { hidden: true }).textContent).toContain(
    "-8"
  )
  fireEvent.change(screen.getByLabelText(m.title), { target: { value: "New" } })
  expect(chart.getAttribute("aria-label")).toBe("New")
  click(m.zoomIn)
  click(m.zoomOut)
  edit("A;B\nK;x")
  expect(screen.getByRole("alert").textContent).toContain("row 2, column 2")
  expect(screen.queryByRole("img")).toBeNull()
  select(m.delimiter, "tab")
  expect(screen.getByRole("alert").textContent).toContain(m.shape)
  toggle(m.columns)
  toggle(m.rows)
  edit("0")
  expect(screen.getByRole("img").textContent).toContain("0")
  click(m.clear)
  expect(screen.getByRole("status").textContent).toContain(m.empty)
  click(m.example)
  expect(screen.getByRole("img").textContent).toContain("-8")
  expect(document.activeElement).toBe(data())
  expect(data().selectionStart).toBe(0)
  expect(data().selectionEnd).toBe(data().value.length)
})
test("recovers after a failed download", async () => {
  render(<Plotter messages={m} lang="en" />)
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toContain(m.failed)
  toggle(m.show)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "heatmap.png")
  )
  click(m.svg)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "heatmap.svg")
})

test("gives long headers and visible numbers more room on wide grids", () => {
  render(<Plotter messages={m} lang="en" />)
  const width = () => Number(screen.getByRole("img").getAttribute("width"))
  const normal = width()
  edit("Store;A;B;C;D;E\nX;1;2;3;4;999999999.1234")
  expect(width()).toBeGreaterThan(normal)
  toggle(m.show)
  expect(width()).toBe(normal)
  edit("Store;A;B;C;D;September\nX;1;2;3;4;5")
  expect(width()).toBeGreaterThan(normal)
})
