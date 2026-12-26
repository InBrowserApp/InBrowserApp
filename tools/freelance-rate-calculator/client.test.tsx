import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example } from "./core/rate"
import m from "./messages/en.json"

function quote(patch: Partial<typeof example>, lang = "en") {
  return calculate({ ...example, ...patch }, lang)
}

test("applies platform fees to revenue and tax to profit", () => {
  expect(quote({}).result).toEqual({
    rate: "80.00",
    quote: "960.00",
    annual: "90,000.00",
    capacity: "1,125",
    expenses: "9,000.00",
    fees: "9,000.00",
    reserve: "18,000.00",
  })
  expect(quote({ tax: "25%", fee: "10%" }).result?.rate).toBe("80.00")
})
test("rounds the rate up before quoting fractional hours and allows blank costs", () => {
  expect(
    quote({
      target: "100",
      cost: "",
      tax: "",
      fee: "",
      hours: "3",
      weeks: "1",
      project: "1.25",
    }).result
  ).toMatchObject({
    rate: "33.34",
    quote: "41.68",
    annual: "100.00",
    fees: "0.00",
  })
  expect(
    quote({
      target: "1",
      tax: "10",
      fee: "0",
      cost: "",
      hours: "1",
      weeks: "1",
      project: "",
    }).result
  ).toMatchObject({ rate: "1.12", quote: undefined })
})
test("preserves exact cents and localized input at the limits", () => {
  expect(
    quote({ hours: "12,5", tax: "25,00", cost: "７５０" }, "de").result?.rate
  ).toBe("160,00")
  expect(quote({ target: "๕๔๐๐๐" }, "th").result?.rate).toBe("80.00")
  expect(
    quote({
      target: "999999999999.99",
      cost: "0",
      tax: "0",
      fee: "0",
      hours: "0.01",
      weeks: "0.01",
    }).result
  ).toMatchObject({ rate: "9,999,999,999,999,900.00", capacity: "0.0001" })
})
test("blocks invalid and incomplete estimates", () => {
  const bad = quote({
    target: "0",
    cost: "-1",
    tax: "-0.5",
    fee: "100",
    hours: "169",
    weeks: "0",
    project: "1e3",
  })
  expect(Object.fromEntries(bad.errors)).toEqual({
    target: "positive",
    cost: "nonnegative",
    tax: "percent",
    fee: "percent",
    hours: "hoursError",
    weeks: "weeksError",
    project: "format",
  })
  expect(bad.result).toBeUndefined()
  for (const key of ["target", "hours", "weeks"])
    expect(quote({ [key]: "" }).result).toBeUndefined()
  for (const key of ["tax", "fee", "cost"])
    expect(quote({ [key]: "1.123" }).result).toBeUndefined()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("updates, copies, clears stale values and restores the example", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("960.00")
  fill(m.project, "-1")
  screen.getByText(m.positive)
  screen.getByText("80.00")
  expect(screen.queryByText(m.quote)).toBeNull()
  fill(m.project, "")
  expect(screen.queryByText(m.quote)).toBeNull()
  fill(m.hours, "20")
  screen.getByText("100.00")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Minimum hourly rate · 100.00")
  )
  fill(m.target, "")
  screen.getByText(m.empty)
  fill(m.tax, "100")
  screen.getByText(m.percent)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("80.00")
})

test("rounds annual platform fees once at a half-cent boundary", () => {
  const { result } = quote({
    target: "50020.67",
    cost: "0",
    tax: "12",
    fee: "13.2",
  })
  expect(result?.fees).toBe("8,644.13")
})
