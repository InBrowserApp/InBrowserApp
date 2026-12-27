import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readCsvRows } from "@workspace/record-csv"
import { calculate, example, type Input, type Unit } from "./plan"
import Client from "./client"
import { colors } from "./preview"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function check(patch: Partial<Input> = {}, unit: Unit = "in", lang = "en") {
  return calculate({ ...example(unit, lang), ...patch }, unit, lang)
}
function plan(patch: Partial<Input> = {}, unit: Unit = "in", lang = "en") {
  const { result } = check(patch, unit, lang)
  if (!result) throw Error("invalid plan")
  return result
}
test("matches the worked example and counts the extra intersections around all edges", () => {
  const p = plan()
  expect(p.finishedWidth).toBe(540000)
  expect(p.finishedHeight).toBe(680000)
  expect(p.materials[0]).toMatchObject({
    strips: 11,
    required: 275000,
    eighths: 7,
    tenths: 7,
    pieces: [
      { quantity: 15, size: 125000 },
      { quantity: 16, size: 125000 },
    ],
    patterns: [
      { times: 10, cuts: [{ quantity: 3, size: 125000 }] },
      { times: 1, cuts: [{ quantity: 1, size: 125000 }] },
    ],
  })
  expect(p.materials[1]).toMatchObject({
    strips: 1,
    required: 25000,
    eighths: 1,
    tenths: 1,
    pieces: [{ quantity: 12, size: 25000 }],
  })
  const outer = plan({ frame: true })
  expect([outer.finishedWidth, outer.finishedHeight]).toEqual([580000, 720000])
  expect(
    outer.materials.flatMap((mat) => mat.pieces.map((piece) => piece.quantity))
  ).toEqual([25, 24, 30])
})
test("uses full horizontal runs without cornerstones and reuses the same strips for short cuts", () => {
  const p = plan({ stones: false })
  expect(p.materials).toHaveLength(1)
  expect(p.materials[0]?.pieces[1]).toMatchObject({
    quantity: 4,
    size: 545000,
    full: 1,
    short: 130000,
  })
  expect(p.materials[0]?.patterns[1]).toEqual({
    times: 1,
    cuts: [
      { quantity: 1, size: 130000 },
      { quantity: 2, size: 125000 },
    ],
  })
  expect(p.materials[0]?.strips).toBe(11)
  expect(plan({ rows: "1" }).materials[0]?.pieces).toEqual([
    { name: "vertical", quantity: 3, full: 0, short: 125000, size: 125000 },
  ])
  expect(plan({ columns: "1", width: "83" }).materials[0]).toMatchObject({
    strips: 8,
    patterns: [],
    pieces: [{ quantity: 4, full: 2, short: 0 }],
  })
  expect(
    plan({ columns: "1", width: "83.0001" }).materials[0]?.pieces[0]?.short
  ).toBe(5001)
  expect(plan({ fabric: "2.5" }).materials[1]?.patterns).toEqual([])
})
test("accepts localized decimal and fractional lengths without rounding down purchases", () => {
  expect(
    plan(
      { columns: "４", width: "１２－１／２", height: "2½", gap: "1 3/16" },
      "in",
      "ja"
    )
  ).toMatchObject({ width: 125000, height: 25000, gap: 11875 })
  expect(plan({ gap: "١ ٣/٨", seam: "¼" }, "in", "ar").gap).toBe(13750)
  expect(plan({ height: "1,25" }, "cm", "de").height).toBe(12500)
  expect(
    plan({ columns: "1", rows: "2", gap: "4" }).materials[0]?.eighths
  ).toBe(1)
  expect(
    plan({ columns: "1", rows: "2", gap: "4.0001" }).materials[0]?.eighths
  ).toBe(2)
  expect(
    plan({ columns: "1", rows: "2", gap: "8.8" }, "cm").materials[0]?.tenths
  ).toBe(1)
  expect(
    plan({ columns: "1", rows: "2", gap: "8.8001" }, "cm").materials[0]?.tenths
  ).toBe(2)
})
test("identifies errors and rejects impossible strips and excessive piece counts", () => {
  for (const bad of [
    "-1",
    "0",
    "1e2",
    "0/2",
    "3/2",
    "1/3",
    "१२/१६",
    "1.23456",
    "5".repeat(25),
  ])
    expect(check({ gap: bad }).errors.gap).toBe("invalid")
  expect(check({ gap: "1/2" }, "cm").errors.gap).toBe("invalid")
  for (const bad of ["0", "31", "1.5", "x"])
    expect(check({ rows: bad }).errors.rows).toBe("countError")
  expect(check({ rows: "1", columns: "1" }).issue).toBe("single")
  expect(check({ fabric: "1" }).issue).toBe("small")
  expect(check({ fabric: "1/2" }).issue).toBe("narrow")
  expect(check({ fabric: "0.5001", stones: false }).issue).toBe("limit")
  expect(
    check({ columns: "1", rows: "26", width: "200.1", fabric: "1.5" }).issue
  ).toBe("limit")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const toggle = (name: string) => fireEvent.click(screen.getByLabelText(name))
test("draws all cuts, recovers from errors and preserves separate plans per unit", () => {
  render(<Client lang="en" messages={m} />)
  const squares = () =>
    screen
      .getByRole("img")
      .querySelector(`path[fill="${colors.squares}"]`)
      ?.getAttribute("d")
      ?.match(/M/g) ?? []
  expect(squares()).toHaveLength(12)
  const field = screen.getByLabelText<HTMLInputElement>(m.width + " (in)")
  fireEvent.focus(field)
  expect(field.selectionEnd).toBe(2)
  toggle(m.frame)
  expect(squares()).toHaveLength(30)
  expect(screen.getByText("58.5 × 72.5 in")).toBeTruthy()
  toggle(m.stones)
  expect(screen.getByText(m.join)).toBeTruthy()
  expect(squares()).toHaveLength(0)
  edit(m.unit, "cm")
  expect(screen.getByText("135 × 170 cm")).toBeTruthy()
  edit(m.rows, "")
  expect(screen.getByRole("status").textContent).toBe(m.missing)
  expect(screen.queryByRole("img")).toBeNull()
  edit(m.rows, "31")
  expect(screen.getByRole("alert").textContent).toBe(m.countError)
  edit(m.rows, "1")
  edit(m.columns, "1")
  expect(screen.getByRole("alert").textContent).toBe(m.single)
  edit(m.unit, "in")
  expect(screen.getByText("58 × 72 in")).toBeTruthy()
  click(m.reset)
  expect(screen.getByText("54 × 68 in")).toBeTruthy()
  edit(m.columns, "1")
  edit(m.width + " (in)", "83")
  expect(screen.queryByText(m.subcuts)).toBeNull()
  expect(screen.getByText("—")).toBeTruthy()
})
test("exports shopping quantities once per fabric and lists all subcuts after retry", async () => {
  render(<Client lang="de" messages={m} />)
  vi.mocked(downloadBlob).mockImplementationOnce(() => {
    throw Error("blocked")
  })
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  click(m.download)
  expect(screen.queryByRole("alert")).toBeNull()
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("quilt-sashing.csv")
  const rows = readCsvRows(await blob.text())
  expect(rows).toHaveLength(4)
  expect(rows[1]).toEqual([
    m.vertical,
    "15",
    "2.5 × 12.5",
    "0",
    "12.5",
    "0.25",
    "42",
    "2.5",
    "11",
    "27.5",
    "0.875",
    "0.7",
    "10 × (3 × 12.5)\n1 × (1 × 12.5)",
    "54 × 68",
    "54.5 × 68.5",
  ])
  expect(rows[2]?.slice(8, 13)).toEqual(["", "", "", "", ""])
  expect(rows[3]?.slice(0, 3)).toEqual([m.squares, "12", "2.5 × 2.5"])
})
