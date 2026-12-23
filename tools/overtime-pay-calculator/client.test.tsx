import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Calculator from "./client"
import { calculate, type Entries } from "./core/pay"
import m from "./messages/en.json"

afterEach(cleanup)
const base = { rate: "20", hours: "45:30", threshold: "40", multiplier: "1.5" }
function run(patch: Partial<Entries> = {}, lang = "en") {
  return calculate({ ...base, ...patch }, lang)
}
it("separates the included premium from the full overtime line", () => {
  expect(run().result).toEqual({
    regular: "40",
    regularPay: "800.00",
    overtime: "5.5",
    overtimeRate: "30.00",
    overtimePay: "165.00",
    premium: "55.00",
    gross: "965.00",
  })
  expect(run({ hours: "45.5" })).toEqual(run())
  expect(run({ hours: "45.30" }).result?.gross).toBe("959.00")
  expect(run({ hours: "45,5", multiplier: "1,5" }, "de").result?.gross).toBe(
    "965,00"
  )
  expect(run({ hours: "४५:३०" }, "hi").result?.gross).toBe("965.00")
})
it("handles zero hours, full overtime and exact half-cent rounding", () => {
  expect(run({ hours: "0" }).result?.gross).toBe("0.00")
  expect(run({ hours: "40:00" }).result?.premium).toBe("0.00")
  expect(
    run({ hours: "0:01", threshold: "0", rate: "0.20" }).result?.gross
  ).toBe("0.01")
  expect(run({ hours: "42", rate: "15.55" }).result).toMatchObject({
    overtimeRate: "23.325",
    overtimePay: "46.65",
    gross: "668.65",
  })
  expect(
    run({ hours: "168:00", threshold: "0", multiplier: "10", rate: "1000000" })
      .result?.gross
  ).toBe("1,680,000,000.00")
})
it("rejects invalid minutes and out-of-range fields without stale results", () => {
  for (const hours of [
    "1:2",
    "1:60",
    "1:3:4",
    "-1:05",
    "1:xx",
    "168:01",
    "1.001",
    "1e1",
    "1".repeat(30),
  ])
    expect(run({ hours }).errors.hours).toBe("timeError")
  for (const rate of ["0", "1000000.01", "-5"])
    expect(run({ rate }).errors.rate).toBe("rateError")
  for (const multiplier of ["0.99", "10.01"])
    expect(run({ multiplier }).errors.multiplier).toBe("multiplierError")
  expect(run({ threshold: "" })).toEqual({ errors: {}, result: null })
})
it("updates the rate, announces invalid time and restores the example", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByText("2×"))
  expect(screen.getByText("1,020.00")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.hours), {
    target: { value: "1:60" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.timeError)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.rate))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("965.00")).toBeTruthy()
})
it("accepts localized inputs in right-to-left layouts", () => {
  render(<Calculator lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.hours), {
    target: { value: "٤٥:٣٠" },
  })
  expect(
    screen.getByText((965).toLocaleString("ar", { minimumFractionDigits: 2 }))
  ).toBeTruthy()
})
