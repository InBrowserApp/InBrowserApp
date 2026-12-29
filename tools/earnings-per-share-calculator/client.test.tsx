import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { expect, it, afterEach, vi } from "vitest"
import { calculate, blank, example } from "./core/eps"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
it("deducts preferred dividends once and respects the share count scale", () => {
  const data = calculate(example, "en")
  expect(data.result).toEqual({ eps: "2.50", available: "1,000,000" })
  expect(
    calculate({ income: "1,2", preferred: "0,2", shares: "0,4" }, "de").result
  ).toEqual({ eps: "2,50", available: "1" })
  expect(
    calculate({ income: "-50000", preferred: "", shares: "100000" }, "en")
      .result?.eps
  ).toBe("-0.50")
})
it("retains small losses, zeros and full precision through division", () => {
  const eps = (income: string, preferred: string, shares: string) =>
    calculate({ income, preferred, shares }, "en").result?.eps
  expect(eps("0", "0", "20")).toBe("0.00")
  expect(eps("5", "6", "100000000")).toBe("-0.00000001")
  expect(eps("1.0000004", "1", "0.0000002")).toBe("2.00")
  expect(eps("1", "0", "3")).toBe("0.333333")
  expect(eps("1.2345675", "0", "1")).toBe("1.234568")
})
it("validates every field even when the calculation is incomplete", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(
    calculate({ income: "1e6", preferred: "-1", shares: "0" }, "en").errors
  ).toEqual({ income: "invalid", preferred: "nonnegative", shares: "positive" })
  expect(
    calculate({ ...example, shares: "1".repeat(49) }, "en").errors.shares
  ).toBe("tooLong")
  expect(
    calculate({ ...example, income: "1234567891234567" }, "en").errors.income
  ).toBe("invalid")
})
it("copies the example, suppresses unfinished sign alerts and clears stale results", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const income = screen.getByLabelText(m.income)
  click(m.example)
  expect(document.activeElement).toBe(income)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain("2.50")
  fireEvent.change(income, { target: { value: "-" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByText("2.50")).toBeNull()
  fireEvent.blur(income)
  screen.getByText(m.invalid)
  click(m.clear)
  screen.getByText(m.empty)
})
it("isolates amounts in RTL clipboard text", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(copy.mock.calls[0]![0]).toContain("\u20662.50\u2069")
})

it("waits for fractional share counts in millions, but rejects zero on blur", () => {
  render(<Calculator lang="de" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.income, "1")
  const shares = screen.getByLabelText(m.shares)
  fireEvent.focus(shares)
  edit(m.shares, "0")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  edit(m.shares, "0,4")
  screen.getByText("2,50")
  const preferred = screen.getByLabelText(m.preferred)
  fireEvent.focus(preferred)
  edit(m.preferred, "0")
  edit(m.preferred, ",")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByText("2,50")).toBeNull()
  edit(m.preferred, "")
  fireEvent.focus(shares)
  edit(m.shares, "0,0")
  expect(screen.queryByText("2,50")).toBeNull()
  const clear = screen.getByRole("button", { name: m.clear })
  expect(fireEvent.mouseDown(clear)).toBe(false)
  fireEvent.blur(shares)
  screen.getByText(m.positive)
})
