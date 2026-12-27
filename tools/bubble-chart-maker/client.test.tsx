import { analyze, axis, label, sample } from "./core/plot"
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
const inspect = (value: string) =>
  fireEvent.change(screen.getByRole("combobox"), { target: { value } })
function renderPlot() {
  render(<Plotter messages={m} lang="en" />)
  return screen.getByRole("img")
}

test("preserves quoted names, localized decimal values and close coordinates", () => {
  expect(analyze('1,5;−0,8;2,5;"A; B"', "de", false)).toMatchObject({
    kind: "valid",
    points: [{ x: 15000, y: -8000, size: 25000, name: "A; B" }],
  })
  expect(analyze('X,Y,S,N\n２,０,1,"A,B"', "en", true)).toMatchObject({
    headers: ["X", "Y", "S", "N"],
    points: [{ name: "A,B", x: 20000, y: 0 }],
  })
  expect(analyze("٣٫١\t−٤\t١٢", "ar", false)).toMatchObject({
    points: [{ x: 31000, y: -40000, size: 120000 }],
  })
  expect(label("  A\u202E  B ")).toBe("A B")
  const scale = axis([9999999999998, 9999999999999], false)
  expect(scale.ratio(9999999999998)).toBe(0)
  expect(scale.ratio(9999999999999)).toBe(1)
  expect(axis([-30000, -15000], true).ticks.at(-1)).toBe(0)
})

test("returns actionable row errors and bounds", () => {
  const read = (s: string, headers = false) => analyze(s, "en", headers)
  expect(read("sep=;\n\n").kind).toBe("empty")
  expect(read("X;Y;Z", true).kind).toBe("empty")
  expect(read("1;2").kind).toBe("columns")
  expect(read("X,Y,S,N\n1,2,3", true)).toEqual({ kind: "columns", row: 2 })
  expect(read("1;2;3; ")).toEqual({ kind: "columns", row: 1 })
  expect(read('1,2,3,"A').kind).toBe("format")
  expect(read("X,,Z", true).kind).toBe("header")
  expect(read("1;2;3,4", true).kind).toBe("header")
  expect(read("sep=;\n1;2;3\n\n0;0;0")).toEqual({ kind: "positive", row: 4 })
  for (const s of ["2;3;1e2", "?;3;1", "0;3.12345;1", "1000000000,1,1"])
    expect(read(s).kind).toBe("invalid")
  expect(read("1;2;3\n".repeat(300)).kind).toBe("valid")
  expect(read("1;2;3\n".repeat(301)).kind).toBe("limit")
  expect(read("a".repeat(40001)).kind).toBe("limit")
  expect(read("1;2;3;" + "x".repeat(25)).kind).toBe("limit")
  expect(read("x".repeat(25) + ";Y;Z", true).kind).toBe("limit")
})

test("scales area and legend together and highlights a coincident bubble", () => {
  const img = renderPlot()
  expect(img.querySelector("text[textLength]")).toBeTruthy()
  edit("X;Y;Size;Name\n1;2;1;A\n1;2;4;B")
  const radii = () =>
    Array.from(img.querySelectorAll("circle[fill-opacity]"), (el) =>
      Number(el.getAttribute("r"))
    )
  expect(radii()).toEqual([34, 17, 17, 34 * Math.SQRT1_2, 34])
  expect(img.querySelector("circle title")!.textContent).toContain("B")
  inspect("1")
  expect(img.querySelector("circle title")!.textContent).toContain("A")
  expect(img.querySelector("circle[stroke-dasharray]")).toBeTruthy()
  expect(img.querySelector("circle")!.getAttribute("cx")).toBe("449")
  fireEvent.click(screen.getByLabelText(m.zero))
  expect(img.querySelector("circle")!.getAttribute("cx")).toBe("724")
  fireEvent.change(screen.getByRole("slider"), { target: { value: "8" } })
  expect(radii()[0]).toBe(4)
  click(m.zoomIn)
  click(m.zoomOut)
  inspect("-1")
  expect(img.querySelector("circle[stroke-dasharray]")).toBeNull()
})

test("removes stale output, recovers headerless rows and restores the sample", () => {
  renderPlot()
  edit("1;2;3")
  expect(screen.getByRole("alert").textContent).toBe(m.header)
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.click(screen.getByLabelText(m.names))
  expect(screen.getByRole("img").textContent).toContain(m.size)
  edit("3;1;-1")
  expect(screen.getByRole("alert").textContent).toBe(
    m.positive.replace("{row}", "1")
  )
  expect(screen.queryByRole("combobox")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(data())
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(data().value).toContain(m.sampleHeader + "\n12;3.6;100;A")
  expect(screen.getByRole("img")).toBeTruthy()
})

test("exports the current chart and retries failed downloads", async () => {
  renderPlot()
  click(m.png)
  expect(await screen.findByText(m.failed)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "Orders & size" },
  })
  expect(screen.queryByRole("alert")).toBeNull()
  inspect("0")
  click(m.svg)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("bubble-chart.svg")
  const xml = await blob.text()
  expect(xml).toContain("Orders &amp; size")
  expect(xml).toContain("stroke-dasharray")
  click(m.png)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(2))
  expect(vi.mocked(downloadBlob).mock.calls[1]![1]).toBe("bubble-chart.png")
})

test("localizes the example with decimal commas and preserves all three quantities", () => {
  const rows = sample("Preis;Bewertung;Bestellungen;Artikel", "de")
  expect(rows).toContain("12;3,6;100;A")
  expect(analyze(rows, "de", true)).toEqual(
    analyze(rows.replaceAll(",", "."), "en", true)
  )
})

test("keeps punctuation in names and does not discard numeric rows as headings", () => {
  const data = "1,2,3,A;B;C\n4,5,6,D"
  expect(analyze(data, "en", false)).toMatchObject({
    points: [{ name: "A;B;C" }, { name: "D" }],
  })
  expect(analyze("1,2,3,A;1;2;3;4", "en", false)).toMatchObject({
    points: [{ name: "A;1;2;3;4" }],
  })
  for (const size of ["3e2", "3.14E-2", "3,14e2", "3.12345", "1000000000"]) {
    const rows = "1;2;" + size + "\n2;4;8"
    expect(analyze(rows, "en", true).kind).toBe("header")
    expect(analyze(rows, "en", false)).toEqual({ kind: "invalid", row: 1 })
  }
})

test("distinguishes commas in headers from decimal commas in the first data row", () => {
  for (const separator of [";", "\t"]) {
    const raw = "Preis, €;Gewicht, kg;Menge\n1,2;3,4;5".replaceAll(
      ";",
      separator
    )
    expect(analyze(raw, "de", true)).toMatchObject({
      headers: ["Preis, €", "Gewicht, kg", "Menge"],
      points: [{ x: 12000, y: 34000, size: 50000 }],
    })
  }
})
