import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { calculate, example } from "./core/frets"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

test("locates octave frets and calculates gaps before rounding positions", () => {
  const { rows } = calculate({ ...example, count: "48" }, "en")
  expect(rows).toHaveLength(48)
  expect(rows[0]?.raw).toEqual(["1", "36.482", "36.482", "1.4363", "1.4363"])
  expect(rows[1]?.raw.slice(1, 3)).toEqual(["70.916", "34.434"])
  // The difference between the rounded positions would be 30.678 mm.
  expect(rows[3]?.raw.slice(1, 3)).toEqual(["134.095", "30.677"])
  expect([12, 24, 36, 48].map((n) => rows[n - 1]?.fraction)).toEqual([
    0.5, 0.75, 0.875, 0.9375,
  ])
  expect(rows[23]?.raw[1]).toBe("487.500")
})

test("treats the same scale entered in any field identically", () => {
  const result = calculate(
    { ...example, field: "scaleIn", value: "25.5" },
    "en"
  )
  expect(result.value("scaleMm")).toBe("647.7")
  expect(result.value("halfMm")).toBe("323.85")
  expect(result.value("halfIn")).toBe("12.75")
  expect(
    calculate({ ...example, field: "halfMm", value: "323,85" }, "de").rows.map(
      (row) => row.raw
    )
  ).toEqual(result.rows.map((row) => row.raw))
  const localized = calculate(
    { ...example, field: "halfIn", value: "١٢٫٧٥", count: "١٢" },
    "ar"
  )
  expect(localized.rows).toHaveLength(12)
  expect(localized.rows[11]?.raw[3]).toBe("12.7500")
})

test("rejects invalid measurements and counts without silently truncating input", () => {
  for (const value of ["0", "-1", "1e3", "12in", "1234567890123", "1,000"]) {
    expect(calculate({ ...example, value }, "en")).toMatchObject({
      invalid: true,
      rows: [],
    })
  }
  for (const count of ["0", "0.5", "49", "-1", "3e0", "no"]) {
    expect(calculate({ ...example, count }, "en")).toMatchObject({
      range: true,
      rows: [],
    })
  }
  expect(
    calculate({ ...example, value: "0.001", count: "1" }, "en").rows[0]?.raw[1]
  ).toBe("0.00005613")
})

afterEach(cleanup)
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("recalculates from the edited field, clears stale values and resets", () => {
  render(<Client lang="en" messages={m} />)
  const octave = screen.getByLabelText<HTMLInputElement>(m.half + " (in)")
  fireEvent.focus(octave)
  expect(octave.selectionStart).toBe(0)
  expect(octave.selectionEnd).toBe(octave.value.length)
  change(m.half + " (in)", "12.75")
  expect(screen.getByLabelText(m.scale + " (mm)")).toHaveProperty(
    "value",
    "647.7"
  )
  change(m.scale + " (in)", "")
  expect(screen.getByLabelText(m.half + " (mm)")).toHaveProperty("value", "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.half + " (mm)", "-3")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByRole("table")).toBeNull()
  change(m.half + " (mm)", "310")
  change(m.count, "49")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  change(m.count, "")
  expect(screen.queryByRole("alert")).toBeNull()
  change(m.count, "1")
  expect(screen.getAllByRole("row")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getAllByRole("row")).toHaveLength(25)
  expect(screen.getByLabelText(m.scale + " (mm)")).toHaveProperty(
    "value",
    "650"
  )
})

test("exports all rows with decimal points even with decimal commas onscreen", async () => {
  render(<Client lang="fr" messages={m} />)
  change(m.scale + " (in)", "25,5")
  change(m.count, "48")
  expect(screen.getByText("323,85 mm")).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("fret-positions.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows).toHaveLength(49)
  expect(rows[0]).toEqual([
    "Fret",
    "From nut (mm)",
    "From previous fret (mm)",
    "From nut (in)",
    "From previous fret (in)",
  ])
  expect(rows[12]?.[1]).toBe("323.850")
  expect(rows[48]?.[3]).toBe("23.9063")
})
