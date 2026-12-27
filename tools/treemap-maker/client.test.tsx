import { analyze, tile, type Options } from "./core/tree"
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
const grouped: Options = { groups: true, header: false, delimiter: "auto" }
const flat: Options = { ...grouped, groups: false }
function valid(text: string, opts = grouped, lang = "en") {
  const parsed = analyze(text, lang, opts)
  if (parsed.kind !== "valid") throw Error(parsed.kind)
  return parsed
}
test("combines repeated labels only within each group, preserving exact decimals", () => {
  const result = valid(
    'sep=;\nType;Name;Cost\n\nB;"Coffee; tea";0,3\nA;Train;0,1\nB;Train;0,5\nA;Train;0,2',
    { ...grouped, header: true },
    "de"
  )
  expect(result.total).toBe(11000)
  expect(result.groups).toEqual([
    {
      name: "B",
      value: 8000,
      items: [
        { name: "Train", value: 5000 },
        { name: "Coffee; tea", value: 3000 },
      ],
    },
    { name: "A", value: 3000, items: [{ name: "Train", value: 3000 }] },
  ])
  expect(valid("A\t1,5\nB\t0,25", flat, "fr").total).toBe(17500)
  expect(valid("A;1,5\nB;0,25", flat, "fr").total).toBe(17500)
  expect(valid("A;١٫٥", flat, "ar").total).toBe(15000)
  expect(valid('Ａ,２．５\n"A,B",1', flat).total).toBe(35000)
  expect(valid("A; X;1\nA;X\u200B;1").groups[0]?.items).toEqual([
    { name: "X", value: 20000 },
  ])
})
test("keeps spreadsheet separators independent of grouping and incomplete rows", () => {
  for (const separator of ["\t", ";"]) {
    const text = [
      "Berlin, DE" + separator + "12,5",
      "Paris, FR" + separator + "8,7",
    ].join("\n")
    expect(analyze(text, "de", grouped)).toEqual({ kind: "shape", row: 1 })
    expect(valid(text, flat, "de").total).toBe(212000)
    expect(analyze("A" + separator + "1,5\nB,7", "fr", flat)).toEqual({
      kind: "shape",
      row: 2,
    })
  }
  expect(valid('"A; B",.5', flat).total).toBe(5000)
  expect(valid("Berlin, DE;12\nParis, FR;8", flat).total).toBe(200000)
  expect(valid("Sales; retail,100\nDelivery,300", flat).total).toBe(4000000)
  expect(valid("A; B,4", { ...flat, delimiter: "comma" }).total).toBe(40000)
  expect(valid("sep=,\nA; B,4", flat).total).toBe(40000)
})
test("flags malformed rows, limits and non-positive values", () => {
  for (const text of ["", "  ", "\t\n "])
    expect(analyze(text, "en", flat).kind).toBe("empty")
  expect(analyze("Name;Amount", "en", { ...flat, header: true }).kind).toBe(
    "empty"
  )
  expect(analyze('"oops;2', "en", { ...flat, delimiter: "semi" }).kind).toBe(
    "format"
  )
  expect(analyze("sep=;\n\nGroup;Name;3\nA;2", "en", grouped)).toEqual({
    kind: "shape",
    row: 4,
  })
  for (const text of [";A;1", "A;;1", "A;" + "x".repeat(33) + ";2"])
    expect(analyze(text, "en", grouped)).toEqual({ kind: "names", row: 1 })
  for (const n of ["0", "-2", "1e5", "1 000", "0.00001", "1234567890", "?", ""])
    expect(analyze("A;" + n, "en", { ...flat, delimiter: "semi" })).toEqual({
      kind: "invalid",
      row: 1,
    })
  for (const text of [
    "x".repeat(40001),
    "A;B;1\n".repeat(201),
    Array.from({ length: 13 }, (_, i) => i + ";A;1").join("\n"),
  ])
    expect(analyze(text, "en", grouped).kind).toBe("limit")
  expect(valid("A;B;999999999.9999\n".repeat(200)).total).toBe(1999999999999800)
})
test("partitions by each value at both levels without gaps or overlaps", () => {
  const result = valid(m.sample)
  const cells = tile(result.groups, {
    x: 0,
    y: 0,
    width: 100,
    height: 80,
  }).flatMap(({ box, row }) => tile(row.items, box))
  expect(cells).toHaveLength(7)
  expect(result.groups.map((g) => g.value)).toEqual([4000000, 3500000, 2500000])
  for (const [i, { box: b, row }] of cells.entries()) {
    expect(b.width * b.height).toBeCloseTo((8000 * row.value) / result.total, 8)
    expect(b.x + b.width).toBeLessThanOrEqual(100.000001)
    expect(b.y + b.height).toBeLessThanOrEqual(80.000001)
    for (const { box: a } of cells.slice(0, i)) {
      expect(
        a.x + a.width <= b.x + 1e-9 ||
          b.x + b.width <= a.x + 1e-9 ||
          a.y + a.height <= b.y + 1e-9 ||
          b.y + b.height <= a.y + 1e-9
      ).toBe(true)
    }
  }
  const flatRows = valid("A,3\nB,2\nC,2\nD,1\nE,1", flat)
  expect(
    tile(flatRows.groups[0]!.items, { x: 0, y: 0, width: 100, height: 100 })
  ).toHaveLength(5)
})
const select = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
const toggle = (name: string) => fireEvent.click(screen.getByLabelText(name))
test("switches between grouped and flat lists, keeps tiny items in the table and restores the sample", () => {
  render(<Plotter messages={m} lang="en" />)
  const chart = () => screen.getByRole("img")
  expect(chart().querySelector("text")?.hasAttribute("textLength")).toBe(true)
  expect(chart().querySelectorAll("title")).toHaveLength(7)
  expect(screen.getByRole("table").textContent).toContain("Transport")
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "Example" },
  })
  expect(chart().getAttribute("aria-label")).toBe("Example")
  click(m.zoomIn)
  click(m.zoomOut)
  select(m.labels, "share")
  expect(
    [...chart().querySelectorAll("text")].map((n) => n.textContent?.trim())
  ).toContain("\u206824%\u2069")
  select(m.labels, "name")
  edit("X;A;3\nY;B;-1")
  expect(screen.getByRole("alert").textContent).toContain("row 2")
  expect(screen.queryByRole("img")).toBeNull()
  toggle(m.groups)
  toggle(m.header)
  select(m.delimiter, "tab")
  edit("Item\tValue\nTiny\t0.0001\nHuge\t999999999")
  expect(screen.getByText("<0.01%")).toBeTruthy()
  expect(chart().querySelectorAll("text")).toHaveLength(2)
  edit("Item\tValue\n" + "x".repeat(32) + "\t1\nA\t2\nB\t3\nC\t4")
  expect(chart().textContent).toContain("…")
  click(m.clear)
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  click(m.example)
  expect(document.activeElement).toBe(data())
  expect(data().selectionEnd).toBe(m.sample.length)
  expect(chart().getAttribute("aria-label")).toBe(m.chart)
})
test("recovers from a failed download and exports both formats", async () => {
  render(<Plotter messages={m} lang="en" />)
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  select(m.labels, "name")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "treemap.png")
  )
  click(m.svg)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "treemap.svg")
})
