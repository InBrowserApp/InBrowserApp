import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate } from "./core/mortgage"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const data = {
  price: "300000",
  down: "60000",
  rate: "6",
  years: "30",
  tax: "3600",
  home: "1200",
  insurance: "",
  fees: "50",
}
test("adds recurring costs without counting them as interest", () => {
  expect(calculate(data, "en").result).toEqual({
    monthly: "1,888.92",
    payment: "1,438.92",
    monthlyTax: "300.00",
    monthlyHome: "100.00",
    monthlyInsurance: "0.00",
    monthlyFees: "50.00",
    loan: "240,000.00",
    share: "20",
    interest: "278,011.65",
  })
})
test("reports zero interest when the monthly principal repeats", () => {
  expect(calculate({ ...data, down: "-0" }, "en").result?.share).toBe("0")
  expect(
    calculate({ ...data, rate: "0", years: "15" }, "en").result?.interest
  ).toBe("0.00")
})
test("handles zero rates, half cents and extreme down payments", () => {
  const zero = {
    ...data,
    rate: "0",
    down: "0",
    price: "1200.06",
    years: "1",
    tax: "0.06",
    home: "",
    insurance: "55.50",
    fees: "",
  }
  expect(calculate(zero, "en").result).toMatchObject({
    interest: "0.00",
    share: "0",
    payment: "100.01",
    monthlyTax: "0.01",
    monthly: "155.52",
  })
  expect(
    calculate(
      { ...zero, price: "1000000000000", down: "999999999999.99" },
      "en"
    ).result?.share
  ).not.toBe("100")
  expect(
    calculate({ ...zero, price: "1200,06", tax: "", insurance: "" }, "de")
      .result?.monthly
  ).toBe("100,01")
  expect(
    calculate({ ...data, rate: "٠٫٠٠٠١", years: "٥٠" }, "ar").result
  ).toBeTruthy()
})
test("rejects invalid amounts, loan terms, rates and optional items", () => {
  for (const [key, values] of Object.entries({
    price: ["0", "some", "1e5", "1,000", "1".repeat(33), "1000000000001"],
    down: ["-5", "300000", "310000"],
    rate: ["-1", "100.1", "0.00123"],
    years: ["0", "51", "1.5"],
    tax: ["1.333"],
    home: ["-1"],
    fees: ["junk"],
    insurance: ["-20"],
  }))
    for (const value of values) {
      const { errors, result } = calculate({ ...data, [key]: value }, "en")
      expect(result).toBeNull()
      expect(errors).toHaveProperty(key)
    }
})
test("copies the budget, hides a stale estimate and recovers after clear", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const price = screen.getByLabelText(m.price)
  fireEvent.click(button(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Estimated monthly housing cost — 1,888.92")
  )
  fireEvent.change(price, { target: { value: "60000" } })
  expect(screen.getByRole("alert").textContent).toBe(m.downError)
  expect(screen.queryByText("1,888.92")).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(price)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(screen.getByText("1,888.92")).toBeTruthy()
})
