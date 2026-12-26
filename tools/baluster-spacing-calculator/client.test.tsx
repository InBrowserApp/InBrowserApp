import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { calculate, example } from "./core/spacing"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const mm = (text: string) => ({ unit: "mm" as const, text })
const inch = (text: string) => ({ unit: "in" as const, text })
function layout(values: Partial<typeof example> = {}, lang = "en") {
  const result = calculate({ ...example, ...values }, lang)
  if (result.kind !== "valid") throw Error(result.kind)
  return result
}
test("requires an extra baluster at equality and computes marks from one datum", () => {
  const result = layout()
  expect(result.rows).toHaveLength(11)
  expect(result.gap).toEqual(["88.3333", "3.47769"])
  expect(result.pitch).toEqual(["128.3333", "5.05249"])
  expect(result.rows[0]?.raw).toEqual([
    "1",
    "88.3333",
    "108.3333",
    "3.47769",
    "4.26509",
  ])
  expect(result.rows[10]?.raw).toEqual([
    "11",
    "1371.6667",
    "1391.6667",
    "54.00262",
    "54.79003",
  ])
  expect(layout({ count: "10" })).toMatchObject({
    outside: true,
    gap: ["100", "3.93701"],
  })
  expect(layout({ limit: mm("100.000001") }).amount).toBe("10")
  const near = layout({ opening: mm("1499.999999"), count: "10" })
  expect(near.gap[0]).toBe("100")
  expect(near.outside).toBe(false)
  expect(layout({ opening: mm("1500.000001"), count: "10" }).outside).toBe(true)
})
test("converts decimal and fractional inches exactly and accepts localized decimals", () => {
  const inputs = { opening: inch("72"), width: inch("1 1/2"), limit: inch("4") }
  const result = layout(inputs)
  expect(result.value("width", "mm")).toBe("38.1")
  expect(result.value("width", "in")).toBe("1 1/2")
  expect(result.rows).toHaveLength(13)
  expect(
    layout(
      { opening: mm("1828,8"), width: mm("38,1"), limit: mm("101,6") },
      "de"
    ).rows.map((r) => r.raw)
  ).toEqual(result.rows.map((r) => r.raw))
  expect(layout({ width: inch("3/4") }).value("width", "mm")).toBe("19.05")
  expect(layout({ width: inch("1/64") }).value("width", "mm")).toBe("0.396875")
  expect(layout({ width: mm("١٢٫٥"), count: "١٠" }, "ar").rows).toHaveLength(10)
  expect(
    layout({ width: mm("0.000001"), opening: mm("0.000002") }).rows[0]?.raw[1]
  ).toBe("0.0000005")
})
test("parses native digits in mixed and simple inch fractions", () => {
  for (const [lang, text] of [
    ["ar", "١ ١/٢"],
    ["hi", "१ १/२"],
    ["th", "๑ ๑⁄๒"],
  ] as const) {
    expect(
      layout({ width: inch(text) }, lang).rows.map((row) => row.raw)
    ).toEqual(layout({ width: inch("1.5") }).rows.map((row) => row.raw))
  }
  expect(layout({ width: inch("٣/٤") }, "ar").value("width", "mm")).toBe(
    (19.05).toLocaleString("ar")
  )
  expect(calculate({ ...example, width: inch("๑/๒") }, "en").invalid).toEqual([
    "width",
  ])
})
test("rejects malformed measurements, impossible fits and oversized layouts", () => {
  for (const text of [
    "-1",
    "0",
    "1e3",
    "1 2/2",
    "3/2",
    "1/3",
    "1/0",
    "1/128",
    "0/8",
    "1/4 in",
    "1234567",
    "0.0000001",
    "1".repeat(25),
  ]) {
    expect(calculate({ ...example, width: inch(text) }, "en").invalid).toEqual([
      "width",
    ])
  }
  for (const count of ["-2", "0", "201", "1.2", "1e2", "a"])
    expect(calculate({ ...example, count }, "en").range).toBe(true)
  expect(calculate({ ...example, opening: mm("40") }, "en").kind).toBe("fit")
  expect(
    calculate({ ...example, opening: mm("41"), limit: mm("0.4") }, "en").kind
  ).toBe("fit")
  expect(calculate({ ...example, opening: mm("999999") }, "en").kind).toBe(
    "many"
  )
  expect(layout({ opening: mm("41") }).amount).toBe("1")
  expect(layout({ opening: mm("28000") }).rows).toHaveLength(200)
})
afterEach(cleanup)
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("switches units without using rounded inputs and clears stale marks on errors", () => {
  render(<Client lang="en" messages={m} />)
  const opening = screen.getByLabelText<HTMLInputElement>(m.opening + " (in)")
  fireEvent.focus(opening)
  expect(opening.selectionEnd).toBe(opening.value.length)
  change(m.count, "10")
  expect(screen.getByRole("alert").textContent).toBe(m.outside)
  change(m.count, "50")
  expect(screen.getByRole("alert").textContent).toBe(m.fit)
  expect(screen.queryByRole("table")).toBeNull()
  change(m.count, "201")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  change(m.count, "")
  change(m.width + " (in)", "1 1/2")
  expect(screen.getByLabelText(m.width + " (mm)")).toHaveProperty(
    "value",
    "38.1"
  )
  change(m.opening + " (mm)", "")
  expect(opening.value).toBe("")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.opening + " (in)", "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getAllByRole("row")).toHaveLength(12)
})
test("downloads all edge and center marks as decimal-point CSV", async () => {
  render(<Client lang="fr" messages={m} />)
  change(m.limit + " (mm)", "100,01")
  expect(screen.getByText("3,93701 in", { selector: "dd bdi" })).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("baluster-marks.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows[0]).toEqual([
    "No.",
    "Left edge (mm)",
    "Center (mm)",
    "Left edge (in)",
    "Center (in)",
  ])
  expect(rows).toHaveLength(11)
  expect(rows[1]).toEqual(["1", "100.0000", "120.0000", "3.93701", "4.72441"])
  expect(rows[10]?.[2]).toBe("1380.0000")
})
