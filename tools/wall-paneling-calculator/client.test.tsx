import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { calculate, example } from "./core/layout"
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
test("moving the butt joints changes the cuts but leaves openings and marks intact", () => {
  const h = layout()
  const v = layout({ join: "vertical" })
  expect(h.openings).toBe(8)
  expect([h.clearWidth.mm, h.clearHeight.mm]).toEqual(["675", "480"])
  expect([v.clearWidth, v.clearHeight]).toEqual([h.clearWidth, h.clearHeight])
  expect([v.x.marks, v.y.marks]).toEqual([h.x.marks, h.y.marks])
  expect(h.x.marks.map((mark) => mark.center.mm)).toEqual([
    "30",
    "765",
    "1500",
    "2235",
    "2970",
  ])
  expect(h.y.marks.map((mark) => mark.edge.mm)).toEqual(["0", "560", "1120"])
  expect(h.cuts.map((c) => [c.qty, c.length.mm])).toEqual([
    [3, "3000"],
    [10, "480"],
  ])
  expect(v.cuts.map((c) => [c.qty, c.length.mm])).toEqual([
    [12, "675"],
    [5, "1200"],
  ])
  expect([h.total.mm, v.total.mm]).toEqual(["13800", "14100"])
})
test("rounds the net length once even when individual cuts repeat indefinitely", () => {
  const h = layout({
    width: mm("500"),
    height: mm("1000.00005"),
    rail: mm("10"),
    rows: "6",
  })
  const v = layout({
    width: mm("1000.00005"),
    height: mm("500"),
    stile: mm("10"),
    columns: "6",
    rows: "4",
    join: "vertical",
  })
  expect(h.total.mm).toBe("8150.0003")
  expect(v.total.mm).toBe(h.total.mm)
})
test("includes the perimeter and marks the last piece from the original datum", () => {
  expect(
    layout({ columns: "1", rows: "1" }).cuts.map((c) => [c.qty, c.length.mm])
  ).toEqual([
    [2, "3000"],
    [2, "1040"],
  ])
  const max = layout({
    columns: "30",
    rows: "30",
    rail: mm("20"),
    width: mm("3001"),
  })
  expect(max.openings).toBe(900)
  expect(max.clearWidth.mm).toBe("38.0333")
  expect(max.x.marks.at(-1)?.edge.mm).toBe("2941")
  expect(max.cuts.map((c) => c.qty)).toEqual([31, 930])
  expect(layout({ width: mm("300.000001") }).clearWidth.mm).toBe("0.00000025")
  expect(calculate({ ...example, width: mm("300") }, "en").kind).toBe("narrow")
  expect(calculate({ ...example, height: mm("240") }, "en").kind).toBe("short")
})
test("reads mixed units and localized fractions", () => {
  const de = layout({ stile: inch("2 1/2"), rail: mm("6,35") }, "de")
  expect(de.value("stile", "mm")).toBe("63,5")
  expect(de.value("rail", "in")).toBe("0,25")
  expect(de.value("stile", "in")).toBe("2 1/2")
  expect(layout({ stile: inch("1/64") }).value("stile", "mm")).toBe("0.396875")
  expect(
    layout({ stile: inch("١ ١⁄٢"), rows: "٢" }, "ar").cuts[1].face.raw[0]
  ).toBe("38.1000")
})
test("accepts full-width digits and common fractional inch notation", () => {
  for (const text of ["２　１／２", "2-1/2", "2½", "２－１／２"]) {
    const result = layout(
      { stile: inch(text), rail: mm("６０．５"), rows: "２" },
      "ja"
    )
    expect(result.value("stile", "mm")).toBe("63.5")
    expect(result.cuts[0].face.mm).toBe("60.5")
    expect(result.openings).toBe(8)
  }
  expect(layout({ rail: inch("⅜") }).value("rail", "mm")).toBe("9.525")
})
test("rejects malformed measurements and counts", () => {
  for (const text of [
    "-1",
    "1½2",
    "1²",
    "-1/2",
    "2-3/2",
    "0",
    "1/3",
    "2/2",
    "0/8",
    "๑/๒",
    "0.0000001",
    "1234567",
    "1e3",
    "1".repeat(25),
  ]) {
    expect(calculate({ ...example, width: inch(text) }, "en").invalid).toEqual([
      "width",
    ])
  }
  for (const rows of ["-2", "0", "31", "100", "1.2", "a"])
    expect(calculate({ ...example, rows }, "en").range).toEqual(["rows"])
})
afterEach(cleanup)
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("updates the diagram, removes stale results and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const width = screen.getByLabelText<HTMLInputElement>(m.width + " (in)")
  fireEvent.focus(width)
  expect(width.selectionEnd).toBe(width.value.length)
  fireEvent.focus(screen.getByLabelText(m.columns))
  const pieces = () => screen.getByRole("img").querySelectorAll("rect")
  expect(pieces()).toHaveLength(13)
  expect(pieces()[0]?.getAttribute("width")).toBe("1")
  fireEvent.click(screen.getByLabelText(m.vertical))
  expect(pieces()).toHaveLength(17)
  expect(pieces()[16]?.getAttribute("height")).toBe("1")
  change(m.width + " (in)", "1/3")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByText(m.download)).toBeNull()
  change(m.width + " (mm)", "299")
  expect(screen.getByRole("alert").textContent).toBe(m.narrow)
  change(m.columns, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  change(m.columns, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.width + " (mm)", "")
  expect(width.value).toBe("")
  fireEvent.click(screen.getByText(m.reset))
  expect(pieces()).toHaveLength(13)
  expect(screen.getAllByRole("row")).toHaveLength(10)
})
test("retries export and keeps each measurement under the correct CSV heading", async () => {
  render(<Client lang="de" messages={m} />)
  change(m.rail + " (mm)", "63,5")
  fireEvent.click(screen.getByLabelText(m.vertical))
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  fireEvent.click(screen.getByText(m.download))
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  fireEvent.click(screen.getByText(m.download))
  expect(screen.queryByText(m.failed)).toBeNull()
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("wall-paneling.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows).toHaveLength(11)
  expect(rows[0]).toEqual([
    "Piece",
    "No.",
    "Quantity",
    "Face width (mm)",
    "Face width (in)",
    "Cut length (mm)",
    "Cut length (in)",
    "Near edge (mm)",
    "Near edge (in)",
    "Center (mm)",
    "Center (in)",
  ])
  expect(rows.every((row) => row.length === 11)).toBe(true)
  expect(rows[1]?.slice(0, 7)).toEqual([
    m.rails,
    "",
    "12",
    "63.5000",
    "2.50000",
    "675.0000",
    "26.57480",
  ])
  expect(rows[2]?.slice(0, 4)).toEqual([m.stiles, "", "5", "60.0000"])
  expect(rows[7]?.[7]).toBe("2940.0000")
  expect(rows[10]?.slice(0, 2)).toEqual([m.fromTop, "3"])
  expect(rows[10]?.[9]).toBe("1168.2500")
})

test("a failed download belongs only to the current plan", () => {
  render(<Client lang="en" messages={m} />)
  for (const update of [
    () => fireEvent.click(screen.getByText(m.reset)),
    () => change(m.columns, "5"),
    () => fireEvent.click(screen.getByLabelText(m.vertical)),
    () => fireEvent.click(screen.getByText(m.reset)),
  ]) {
    vi.mocked(downloadBlob).mockImplementationOnce(() => {
      throw Error("blocked")
    })
    fireEvent.click(screen.getByText(m.download))
    expect(screen.getByRole("alert").textContent).toBe(m.failed)
    update()
    expect(screen.queryByText(m.failed)).toBeNull()
  }
})
