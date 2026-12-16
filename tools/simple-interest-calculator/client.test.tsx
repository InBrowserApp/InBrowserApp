import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, type Input } from "./core/interest"
import Calculator from "./client"
import m from "./messages/en.json"

const example: Input = {
  principal: "10000",
  rate: "6",
  term: "18",
  unit: "months",
  basis: 365,
}
function calc(input: Partial<Input>, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("uses simple interest across fractional years, months and day bases", () => {
  expect(calc({}).result).toMatchObject({
    interest: "900.00",
    total: "10,900.00",
  })
  expect(calc({ unit: "years", term: "1.5" }).result?.total).toBe("10,900.00")
  expect(calc({ unit: "months", term: "1.5" }).result?.interest).toBe("75.00")
  expect(calc({ unit: "days", term: "90" }).result?.interest).toBe("147.95")
  expect(calc({ unit: "days", term: "90", basis: 360 }).result?.interest).toBe(
    "150.00"
  )
  expect(calc({ rate: "0" }).result?.total).toBe("10,000.00")
})
test("rounds half cents once, including amounts above safe integer limits", () => {
  expect(calc({ principal: "1", rate: "6", term: "1" }).result?.total).toBe(
    "1.01"
  )
  expect(
    calc({ principal: "999999999999999.99", rate: "100", term: "12" }).result
      ?.total
  ).toBe("1,999,999,999,999,999.98")
  expect(
    calc({ principal: "100,50", rate: "2,5", term: "6" }, "de").result?.interest
  ).toBe("1,26")
  expect(calc({ term: "٩٠", unit: "days" }, "ar").result).not.toBeNull()
})
test("keeps blank fields separate from invalid or negative input", () => {
  expect(calc({ rate: "" })).toEqual({ errors: {}, result: null })
  expect(calc({ principal: "0", rate: "−1", term: "0" }).errors).toEqual({
    principal: "principalError",
    rate: "rateError",
    term: "termError",
  })
  expect(calc({ principal: "1.005" }).errors.principal).toBe("principalError")
  for (const term of ["-1", "1.5", "0"])
    expect(calc({ unit: "days", term }).errors.term).toBe("daysError")
  for (const rate of ["xyz", "1,000", "1e2", "9999999999999999999"])
    expect(calc({ rate }).errors.rate).toBe("invalid")
})
test("switches units, clears stale values, restores example and copies results", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(m.unit, "days")
  edit(m.term, "1.5")
  expect(screen.getByRole("alert").textContent).toBe(m.daysError)
  expect(screen.queryByText("900.00")).toBeNull()
  edit(m.term, "90")
  edit(m.basis, "360")
  expect(screen.getByText("150.00")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    "Simple interest: 150.00\nPrincipal plus interest: 10,150.00\n10,000 × (6 / 100) × (90 / 360)"
  )
  edit(m.basis, "365")
  expect(screen.getByText("147.95")).toBeTruthy()
  expect(screen.queryByText(m.copied)).toBeNull()
  click(m.clear)
  expect(screen.getByLabelText(m.unit)).toHaveProperty("value", "days")
  expect(screen.getByLabelText(m.basis)).toHaveProperty("value", "365")
  expect(document.activeElement).toBe(screen.getByLabelText(m.principal))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  expect(screen.queryByLabelText(m.basis)).toBeNull()
  expect(screen.getByText("900.00")).toBeTruthy()
})
