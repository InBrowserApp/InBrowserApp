import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { calculate, type InputValues } from "./core/fees"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = {
  initial: "10000",
  monthly: "200",
  years: "20",
  rate: "7",
  a: "0.05",
  b: "1",
}
const run = (patch: Partial<InputValues> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("separates charges from the reduction in ending value and reconciles displayed cents", () => {
  expect(run().result).toMatchObject({
    higher: "a",
    gap: "17,495.21",
    contributed: "58,000.00",
    baseline: "140,204.12",
    a: { ending: "139,204.78", paid: "606.29", impact: "999.34" },
    b: { ending: "121,709.57", paid: "11,086.04", impact: "18,494.55" },
  })
  expect(run({ b: "0" }).result).toMatchObject({
    higher: "b",
    gap: "999.34",
    b: { paid: "0.00", impact: "0.00" },
  })
})
test("uses effective annual growth and deposits at month end even during losses", () => {
  const res = run({
    initial: "0",
    monthly: "100",
    rate: "0",
    years: "1",
    a: "0",
    b: "1.2",
  }).result!
  expect(res.baseline).toBe("1,200.00")
  expect(res.b.paid).toBe("6.58")
  expect(res.b.impact).toBe(res.b.paid)
  expect(
    run({ initial: "0.5", monthly: "0", years: "1", a: "0", b: "0" }).result
  ).toMatchObject({ higher: null, baseline: "0.54" })
  const down = run(
    { initial: "100", monthly: "0", years: "1", rate: "−20", a: "0,05" },
    "de"
  ).result!
  expect(down.baseline).toBe("80,00")
  expect(down.b.paid).not.toBe(down.b.impact)
})
test("rejects out-of-range values and supports localized digits", () => {
  expect(
    run({
      initial: "-1",
      monthly: "0.001",
      years: "60.1",
      rate: "-100",
      a: "10.01",
      b: "1e2",
    }).errors
  ).toEqual({
    initial: "amountError",
    monthly: "amountError",
    years: "yearsError",
    rate: "rateError",
    a: "feeError",
    b: "invalid",
  })
  expect(
    run({
      rate: "100.1",
      a: "0.00001",
      b: "-0.1",
      years: "0",
      monthly: "1000000000001",
    }).errors
  ).toEqual({
    rate: "rateError",
    a: "feeError",
    b: "feeError",
    years: "yearsError",
    monthly: "amountError",
  })
  expect(run({ rate: "0.12345", years: "61" }).errors.rate).toBe("rateError")
  expect(run({ initial: "0", monthly: "0" }).errors.initial).toBe("zero")
  expect(run({ years: "๒๐", rate: "७", monthly: "２００" }).result).toEqual(
    run().result
  )
  expect(run({ years: "۲۰", initial: "١٠٠٠٠" }).result).toEqual(run().result)
  expect(run({ initial: "10²" }).errors.initial).toBe("invalid")
  expect(run({ a: "-0" }).result?.a.ratio).toBe("0%")
  expect(run({ a: "0.5¹" }).errors.a).toBe("invalid")
  expect(run({ a: "0,5", b: "1" }, "vi").result?.a.ratio).toContain("0,5")
  for (const key of Object.keys(example))
    expect(run({ [key]: "" }).result).toBeNull()
})
test("updates the comparison and copies assumptions along with results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Fund A · 0.05%")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Ending balance · 121,709.57")
  )
  change(m.a, "1")
  screen.getByText(m.equal)
  change(m.years, "1.5")
  screen.getByText(m.yearsError)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.initial))
  screen.getByText(m.empty)
  click(m.example)
  expect(screen.getByRole("status").textContent).toContain("17,495.21")
})
test("isolates numeric values in copied RTL comparisons", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206617,495.21\u2069")
  )
})
