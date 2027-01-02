import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, formatVolume } from "./core/sweat"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const sample = {
  before: "70",
  after: "69.4",
  minutes: "90",
  drink: "500",
  urine: "100",
}
test("accounts for drinks and urine before dividing by hours", () => {
  const result = calculate(sample, "kg", "mL", "en").result!
  expect(result.change.toString()).toBe("-0.6")
  expect(formatVolume(result.total, "en", false)).toEqual([
    "1 L",
    "33.81 US fl oz",
  ])
  expect(formatVolume(result.rate, "en", true)).toEqual([
    "0.67 L/h",
    "22.54 US fl oz/h",
  ])
})
test("distinguishes pounds from fluid ounces and treats blank urine as zero", () => {
  const result = calculate(
    { ...sample, after: "69", drink: "10", urine: "" },
    "lb",
    "US fl oz",
    "en"
  ).result!
  expect(result.total.toString()).toBe("749.327665625")
})
test("accepts weight gain covered by intake and detects inconsistent measurements", () => {
  const gain = { ...sample, after: "70.4" }
  expect(calculate(gain, "kg", "mL", "en").result?.total.isZero()).toBe(true)
  expect(
    calculate({ ...gain, drink: "499.99" }, "kg", "mL", "en").negative
  ).toBe(true)
  const result = calculate(
    { ...gain, drink: "500.01" },
    "kg",
    "mL",
    "en"
  ).result!
  expect(formatVolume(result.rate, "en", true)).toEqual([
    "< 0.01 L/h",
    "< 0.01 US fl oz/h",
  ])
})
test("uses local decimal marks and full-width digits", () => {
  const result = calculate(
    { ...sample, after: "６９，４" },
    "kg",
    "mL",
    "de"
  ).result!
  expect(formatVolume(result.rate, "de", true)[0]).toBe("0,67 L/h")
})
test("rejects out-of-range, ambiguous and incomplete measurements", () => {
  const invalid = {
    before: "0",
    after: "301",
    minutes: "1.5",
    drink: "-1",
    urine: "0.001",
  }
  expect(Object.keys(calculate(invalid, "kg", "mL", "en").errors)).toHaveLength(
    5
  )
  for (const drink of ["", "1e3", "1,000", "20001", "NaN", "０".repeat(1000)]) {
    expect(
      calculate({ ...sample, drink }, "kg", "mL", "en").result
    ).toBeUndefined()
  }
})
test("keeps separate unit entries, hides stale results and resets all drafts", () => {
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const status = screen.getByRole("status")
  const inputs = screen.getAllByRole("textbox")
  const [weight, volume] = screen.getAllByRole("combobox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  click(m.example)
  expect(status.textContent).toContain("0.67 L/h")
  change(weight!, "lb")
  expect(status.textContent).toContain(m.units)
  change(inputs[0]!, "155")
  change(weight!, "kg")
  change(volume!, "US fl oz")
  change(inputs[3]!, "0")
  expect(status.textContent).toContain("0.4 L/h")
  change(inputs[4]!, "100")
  expect(status.textContent).toContain(m.negative)
  change(inputs[2]!, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.timeError)
  expect(status.textContent).toBe("—")
  click(m.clear)
  expect(status.textContent).toBe(m.empty)
  change(weight!, "lb")
  change(volume!, "mL")
  expect(inputs.every((el) => (el as HTMLInputElement).value === "")).toBe(true)
  expect(document.activeElement).toBe(inputs[0])
})
test("shows local limits in the selected units and accepts the upper bounds", () => {
  render(<Calculator messages={m} lang="he" />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const fields = screen.getAllByRole("textbox")
  fireEvent.change(fields[3]!, { target: { value: "20001" } })
  expect(screen.getByRole("alert").textContent).toBe(
    m.fluidError.replace("{max}", "20000")
  )
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  const high = {
    before: "700",
    after: "699",
    minutes: "1440",
    drink: "700",
    urine: "700",
  }
  expect(calculate(high, "lb", "US fl oz", "en").result?.total.toString()).toBe(
    "453.59237"
  )
})
