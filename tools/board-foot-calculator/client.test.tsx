import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, imperial, sample, type Board } from "./core/board"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function single(change: Partial<Board> = {}) {
  return calculate(
    [{ ...sample[0]!, count: "1", ...change }],
    imperial,
    "",
    "en"
  )
}
test("sums lumber by volume and prices unrounded board feet", () => {
  expect(single().result?.bf).toBe("4")
  const estimate = calculate(sample, imperial, "4", "en")
  expect(estimate.rows.map((row) => row.bf)).toEqual(["12", "10"])
  expect(estimate.result).toEqual({
    bf: "22",
    ft: "1.83333",
    metric: "0.05191",
    cost: "88.00",
  })
  expect(
    calculate(
      [{ ...sample[0]!, width: "1", length: "1", count: "1" }],
      imperial,
      "0.06",
      "en"
    ).result?.cost
  ).toBe("0.01")
  expect(single({ thickness: "1 1/2" }).result?.bf).toBe("6")
  expect(single({ thickness: "1 1⁄2" }).result?.bf).toBe("6")
  expect(single({ width: "1/64" }).result?.metric).toBe("0.000024581")
})
test("uses localized measurements and mixed metric units", () => {
  const board = {
    id: 1,
    thickness: "25,4",
    width: "30,48",
    length: "0,3048",
    count: "1",
  }
  expect(
    calculate(
      [board],
      { thickness: "mm", width: "cm", length: "m" },
      "2,55",
      "de"
    ).result
  ).toMatchObject({ bf: "1", cost: "2,55" })
})
test("does not show partial totals for incomplete or invalid rows", () => {
  for (const thickness of [
    "0",
    "-1",
    "0/4",
    "4/0",
    "1/3",
    "1 5/4",
    "1 0/0",
    "1e6",
    "2/",
    "12345678901/2",
    "wood",
    "²",
    "۱/۲",
    "1/۲",
    "۱ 1/2",
    "1/4/4",
  ]) {
    expect(single({ thickness }).rows[0]!.errors.thickness).toBe("invalid")
  }
  expect(single({ width: "" }).result).toBeNull()
  for (const count of ["0", "-1", "1.5", "1000001"])
    expect(single({ count }).rows[0]!.errors.count).toBe("integer")
  expect(single({ count: "" }).rows[0]!.errors).toEqual({})
})
test("adds, prices, copies and removes rows and resets the list", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  click(m.add)
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(8, "1")
  change(9, "6")
  change(10, "8")
  change(12, "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  change(12, "4")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("104.00"))
  click("Remove 3")
  change(0, "1/3")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  )
  click(m.example)
  fireEvent.change(screen.getAllByRole("combobox")[2]!, {
    target: { value: "in" },
  })
  expect(screen.getByText("1.83333 BF")).toBeTruthy()
})
test("isolates dimensions and volumes in an RTL paste target", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  const text = writeText.mock.calls[0]![0]
  expect(text).toContain("\u20665/4 in × 8 in × 6 ft × 2 = 10 BF\u2069")
  expect(text).toContain("\u20661.83333 ft³ · 0.05191 m³\u2069")
})
