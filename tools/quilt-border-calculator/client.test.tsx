import {
  cleanup,
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { calculate, example, type Input, type Unit } from "./plan"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
function plan(patch: Partial<Input> = {}, unit: Unit = "in", lang = "en") {
  const { result } = calculate({ ...example(unit, lang), ...patch }, unit, lang)
  if (!result) throw Error("invalid plan")
  return result
}
test("builds each pair from the previous raw edges and packs four short cuts into one strip", () => {
  const result = plan()
  expect(result.outer).toMatchObject({
    width: 525000,
    height: 645000,
    finishedWidth: 520000,
    finishedHeight: 640000,
  })
  expect(result.layers[0]).toMatchObject({
    width: 445000,
    height: 565000,
    cut: 25000,
    pairs: [
      { name: "sides", joined: 525000, full: 1, short: 110000 },
      { name: "ends", joined: 445000, full: 1, short: 30000 },
    ],
    strips: 5,
    subcuts: [[110000, 110000, 30000, 30000]],
    required: 125000,
    eighths: 3,
    tenths: 4,
  })
  expect(result.layers[1]).toMatchObject({
    cut: 45000,
    strips: 6,
    subcuts: [[150000, 150000, 110000], [110000]],
    required: 270000,
    eighths: 6,
    tenths: 7,
  })
  const reversed = plan({ first: "ends" })
  expect(reversed.layers[0]?.pairs).toEqual([
    { name: "ends", joined: 405000, full: 0, short: 405000 },
    { name: "sides", joined: 565000, full: 1, short: 150000 },
  ])
  expect(reversed.layers[1]?.pairs.map((p) => p.joined)).toEqual([
    445000, 645000,
  ])
  expect(reversed.outer.finishedWidth).toBe(result.outer.finishedWidth)
})
test("handles exact full strips, exact joins and tiny overages", () => {
  const input = { width: "38", height: "83.5", borders: ["2"] }
  expect(plan(input).layers[0]).toMatchObject({
    pairs: [
      { full: 2, short: 0 },
      { full: 1, short: 0 },
    ],
    subcuts: [],
    strips: 6,
  })
  expect(plan({ ...input, height: "83.5001" }).layers[0]).toMatchObject({
    strips: 7,
    subcuts: [[5001, 5001]],
  })
  const metric = {
    width: "38",
    height: "42",
    borders: ["2"],
    seam: "0.25",
    fabric: "42",
  }
  expect(plan(metric, "cm").layers[0]).toMatchObject({
    strips: 4,
    required: 100000,
    tenths: 1,
  })
  expect(plan({ ...metric, seam: "0.2501" }, "cm").layers[0]?.tenths).toBe(2)
})
test("accepts mixed fractions, native digits and localized metric decimals", () => {
  const result = plan()
  for (const width of ["40-1/2", "40½", "４０　１／２", "40 8⁄16", "40 1 / 2"])
    expect(plan({ width, seam: "¼" })).toEqual(result)
  expect(plan({ seam: "1/16" })).toEqual(plan({ seam: "0.0625" }))
  expect(plan({ width: "٤٠ ١⁄٢" }, "in", "ar")).toEqual(result)
  expect(plan({ seam: "0,6" }, "cm", "fr").layers[0]).toMatchObject({
    required: 310000,
    strips: 5,
    eighths: 3,
    tenths: 4,
  })
})
test("rejects impossible dimensions, missing amounts and invalid fractions", () => {
  const input = example("in", "en")
  for (const value of [
    "-1",
    "0",
    "1e2",
    "0/4",
    "3/2",
    "1/3",
    "1/0",
    "3.00001",
    "12345",
    "๑/๒",
    "1".repeat(25),
  ]) {
    expect(calculate({ ...input, seam: value }, "in", "en").errors.seam).toBe(
      "invalid"
    )
  }
  expect(
    calculate({ ...input, borders: ["", "1/2"] }, "cm", "en").errors
  ).toEqual({ 0: "missing", 1: "invalid" })
  expect(calculate({ ...input, width: "0.5" }, "in", "en").issue).toBe("narrow")
  expect(calculate({ ...input, fabric: "0.5001" }, "in", "en").issue).toBe(
    "limit"
  )
})
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("keeps each unit's plan, focuses added rows and updates the preview after removal", async () => {
  render(<Client lang="en" messages={m} />)
  const first = screen.getByLabelText<HTMLInputElement>("Border 1 (in)")
  fireEvent.focus(first)
  expect(first.selectionEnd).toBe(first.value.length)
  change("Border 1 (in)", "1 1/2")
  fireEvent.click(screen.getByLabelText(m.ends))
  expect(screen.getByText("51 × 63 in")).toBeTruthy()
  change(m.unit, "cm")
  expect(screen.getByText("131.8 × 161.8 cm")).toBeTruthy()
  change("Center width (cm)", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByRole("img")).toBeNull()
  change("Center width (cm)", "1")
  expect(screen.getByRole("alert").textContent).toBe(m.narrow)
  change(m.unit, "in")
  expect(screen.getByLabelText(m.ends)).toHaveProperty("checked", true)
  expect(screen.getByText("51 × 63 in")).toBeTruthy()
  click(m.add)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText("Border 3 (in)"))
  )
  expect(screen.getByText(m.missing)).toBeTruthy()
  expect(screen.queryByText(m.download)).toBeNull()
  change("Border 3 (in)", "3")
  expect(screen.getByText("57 × 69 in")).toBeTruthy()
  click("Remove border 2")
  expect(screen.getByLabelText("Border 2 (in)")).toHaveProperty("value", "3")
  click("Remove border 2")
  expect(
    screen.getByRole("button", { name: "Remove border 1" })
  ).toHaveProperty("disabled", true)
  click(m.reset)
  expect(screen.getByText("52 × 64 in")).toBeTruthy()
  change("Center width (in)", "38")
  change("Center height (in)", "42")
  click("Remove border 2")
  expect(screen.queryByText(m.subcuts)).toBeNull()
  expect(screen.getAllByText("—")).toHaveLength(2)
})
test("exports a row per fabric in sewing order with line breaks between subcut strips", async () => {
  render(<Client lang="de" messages={m} />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  click(m.download)
  expect(screen.queryByRole("alert")).toBeNull()
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("quilt-borders.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows).toHaveLength(3)
  expect(rows[0]?.[9]).toContain(m.sides)
  expect(rows[1]).toEqual([
    "1",
    "2",
    "42",
    "0.25",
    "2.5",
    "5",
    "12.5",
    "0.375",
    "0.4",
    "52.5",
    "1",
    "11",
    "44.5",
    "1",
    "3",
    "11 + 11 + 3 + 3",
    "44.5 × 56.5",
    "44 × 56",
  ])
  expect(rows[2]?.slice(15)).toEqual([
    "15 + 15 + 11\n11",
    "52.5 × 64.5",
    "52 × 64",
  ])
})
