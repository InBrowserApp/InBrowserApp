import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { example, makePlot, parseSample } from "./core/plot"
import Plotter from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function values(text: string, lang = "en") {
  const parsed = parseSample(text, lang)
  if (parsed.kind !== "valid") throw Error(parsed.kind)
  return parsed.values
}
test("reads localized lists and distinguishes decimals from list separators", () => {
  expect(values("−3.02;\n+.5，1, 2\t−0")).toEqual([-3020, 0, 500, 1000, 2000])
  expect(values("3,20 3,2;0,001", "de")).toEqual([1, 3200, 3200])
  expect(values("١٫٣؛٢،٠", "ar")).toEqual([0, 1300, 2000])
  expect(values("１２，２３", "ja")).toEqual([12000, 23000])
  expect(values("－１２．３　＋５", "zh-CN")).toEqual([-12300, 5000])
  expect(parseSample("1²", "ja").kind).toBe("invalid")
  expect(values("१२;६.५", "hi")).toEqual([6500, 12000])
  for (const token of [
    "1e2",
    "-",
    "1.2345",
    "10000000",
    "3\u202f100",
    "NaN",
    "5%",
  ]) {
    expect(parseSample("2 3 " + token, "en")).toEqual({
      kind: "invalid",
      position: 3,
    })
  }
  expect(parseSample("1,2,3", "fr").kind).toBe("invalid")
  expect(values("1 ".repeat(500))).toHaveLength(500)
  expect(parseSample("1 ".repeat(501), "en").kind).toBe("limit")
  expect(parseSample(" ".repeat(12001), "en").kind).toBe("limit")
})
test("keeps repetitions and short gaps, compresses large gaps without creating each stem", () => {
  const plot = makePlot(values("11 11 49 992 9999999"), [], false)
  expect(plot.rows.map((row) => row?.stem)).toEqual([
    "1",
    "2",
    "3",
    "4",
    undefined,
    "99",
    undefined,
    "999999",
  ])
  expect(plot.rows[0]?.a).toBe("1 1")
  expect(plot.rows[1]?.a).toBe("")
  expect(plot.a).toEqual({ min: 11, median: 49, max: 9999999, count: 5 })
  expect(plot.b).toBeNull()
  expect(makePlot(values("0.00 -0"), [], false).key).toEqual({
    stem: "0",
    leaf: 0,
    value: 0,
  })
  expect(makePlot(values("0"), values("0.020"), false).key).toEqual({
    stem: "0",
    leaf: 2,
    value: 0.02,
  })
})
test("orders both samples outwards from shared stems, including opposite sides of zero", () => {
  const plot = makePlot(
    values("-.004 -.008 -.009 .001 -.012 0"),
    values("-0.01 0.009 -0.002 0.003"),
    true
  )
  expect(plot.unit).toBe(0.001)
  expect(plot.a.median).toBe(-0.006)
  expect(plot.b?.median).toBe(0.0005)
  expect(plot.rows).toEqual([
    { stem: "−1", range: "5–9", a: "", b: "" },
    { stem: "−1", range: "0–4", a: "2", b: "0" },
    { stem: "−0", range: "5–9", a: "9 8", b: "" },
    { stem: "−0", range: "0–4", a: "4", b: "2" },
    { stem: "0", range: "0–4", a: "0 1", b: "3" },
    { stem: "0", range: "5–9", a: "", b: "9" },
  ])
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const input = (name: string) => screen.getByLabelText<HTMLTextAreaElement>(name)
const edit = (name: string, value: string) =>
  fireEvent.change(input(name), { target: { value } })
test("replaces the example and recovers from errors without losing the other sample", () => {
  render(<Plotter lang="en" messages={m} />)
  expect(screen.getByText("34.5")).toBeTruthy()
  expect(screen.getByText("1 2 2 7")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(input(m.a))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  edit(m.b, "1 2")
  edit(m.a, "2 ?")
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{position}", "2")
  )
  expect(screen.queryByRole("table")).toBeNull()
  edit(m.a, "0.1")
  edit(m.b, "0 ".repeat(501))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(input(m.a).value).toBe("0.1")
  edit(m.b, "1")
  expect(screen.getByText(m.comparison)).toBeTruthy()
  click(m.clear)
  expect(input(m.b).value).toBe("")
  click(m.example)
  expect(input(m.a).value).toBe(example)
})
test("exports aligned text with a key, reversed left leaves, split labels and gap markers", async () => {
  render(<Plotter lang="en" messages={m} />)
  edit(m.a, "31 37 200")
  edit(m.b, "38 32")
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue()
  click(m.copy)
  await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
  const copy = writeText.mock.calls[0]![0]
  expect(copy).toContain("8 2 |  3 | 1 7")
  expect(copy).toContain("3 | 1 = 31")
  expect(copy).toContain("⋮")
  expect(copy).toContain(m.gap)
  expect(copy).toContain(m.read)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.downloadError)
  click(m.download)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(await vi.mocked(downloadBlob).mock.calls[1]![0].text()).toBe(copy)
  fireEvent.click(screen.getByLabelText(m.split))
  click(m.download)
  expect(await vi.mocked(downloadBlob).mock.calls[2]![0].text()).toContain(
    "8 |  3 [5–9] | 7"
  )
})

test("shows the decimal comma hint and keeps half-thousandths in the median", () => {
  render(<Plotter lang="fr" messages={m} />)
  expect(screen.getByText(m.hint + " " + m.comma)).toBeTruthy()
  edit(m.a, "0,001 0,002")
  expect(screen.getByText("0,0015")).toBeTruthy()
  expect(screen.getByText("0 | 1 = 0,001")).toBeTruthy()
})

test("isolates the key and keeps the shared stem between both samples in RTL text", async () => {
  render(<Plotter lang="ar" messages={m} />)
  edit(m.a, "-9999999.999")
  edit(m.b, "-9999999.998")
  click(m.download)
  const text = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(text).toContain("\u200e8 | −999999999 | 9")
  expect(text).toContain("\u2066−999999999 | 9 = ")
})

test("exports a single sample and clears failure feedback when editing the plot", async () => {
  render(<Plotter lang="en" messages={m} />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.downloadError)
  edit(m.a, "-4 0 4")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.download)
  const text = await vi.mocked(downloadBlob).mock.calls[1]![0].text()
  expect(text).toContain("Stem | Leaves\n\n−0 | 4\n 0 | 0 4")
  expect(text).not.toContain(m.b)
})

test("returns to the first stem when either sample or the split setting changes", () => {
  render(<Plotter lang="en" messages={m} />)
  const region = () => screen.getByRole("region")
  for (const change of [
    () => edit(m.a, "12 21 32"),
    () => edit(m.b, "10 20"),
    () => fireEvent.click(screen.getByLabelText(m.split)),
  ]) {
    region().scrollTop = 120
    change()
    expect(region().scrollTop).toBe(0)
  }
  click(m.clear)
  edit(m.a, " ".repeat(12001))
  screen.getByText(m.limit)
  click(m.clear)
  expect(input(m.a).value).toBe("")
})
