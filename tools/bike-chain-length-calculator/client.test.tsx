import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, vi, expect } from "vitest"
import Client from "./client"
import { calculate, example, pathLength } from "./core/chain"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("rounds a taut path up in whole pairs, without adding a pair at an exact boundary", () => {
  expect(pathLength(420 / 12.7, 50, 34)?.loop).toBeCloseTo(108.33790995256, 9)
  expect(pathLength(420 / 12.7, 34, 50)?.paired).toBe(110)
  expect(pathLength(406.4 / 12.7, 36, 36)?.paired).toBe(100)
  expect(pathLength(406.401 / 12.7, 36, 36)?.paired).toBe(102)
  expect(pathLength(4, 50, 34)).toBeNull()
  const result = calculate({ ...example, stay: "１６，５" }, "in", "mm", "de")
  expect(result.display).toBe("419,1")
  expect(
    calculate({ ...example, stock: "1.000" }, "mm", "mm", "de").stock
  ).toBe(1000)
  expect(result.path?.distance).toBe(33)
})
test("compares the packaged length after adding the selected allowance and copies the estimate", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  screen.getByText("112 links")
  screen.getByText(m.surplus + " · 4")
  click("+6")
  screen.getByText(m.exact)
  click("in")
  const inches = m.stay + " (in)"
  expect((screen.getByLabelText(inches) as HTMLInputElement).value).toBe(
    "16.5354330709"
  )
  click("mm")
  screen.getByDisplayValue("420")
  click("in")
  change(inches, "17")
  change(m.front, "32")
  change(m.rear, "52")
  change(m.stock, "110")
  screen.getByText("118 links")
  screen.getByText(m.short + " · 8")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("118 links"))
  )
  change(m.stock, "0")
  change(m.stock, "bad")
  screen.getByText(m.stockError)
  expect(screen.queryByText(m.short + " · 8")).toBeNull()
  change(inches, "")
  screen.getByText(m.empty)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(inches, "1")
  screen.getByText(m.overlap)
  change(inches, "101")
  screen.getByText(m.stayError.replace("{max}", "100 in"))
  click("mm")
  expect(screen.queryByText(m.stayError.replace("{max}", "100 in"))).toBeNull()
  change(m.front, "50.5")
  screen.getByText(m.teethError)
  click(m.reset)
  screen.getByText("112 links")
  expect(screen.queryByRole("alert")).toBeNull()
})
test("preserves a measurement just above a pair boundary when switching units and copying", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.stay + " (mm)", "419.10000001")
  change(m.front, "40")
  change(m.rear, "40")
  fireEvent.click(screen.getByRole("button", { name: "in" }))
  screen.getByText("110 links")
  screen.getByText("108 links")
  const shown = (screen.getByLabelText(m.stay + " (in)") as HTMLInputElement)
    .value
  expect(Number(shown)).toBeGreaterThan(16.5)
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("419.10000001 mm")
    )
  )
})
