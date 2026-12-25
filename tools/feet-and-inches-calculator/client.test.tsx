import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { readLength, calculate } from "./length"
afterEach(cleanup)
function length(feet: string, inches: string, lang = "en") {
  return readLength({ feet, inches }, lang).value!
}
test("carries fractional inches and converts exact values", () => {
  expect(
    calculate(length("5", "8¾"), length("2", "5 1/2"), false, "en")
  ).toEqual({
    primary: "8 ft 2 1/4 in",
    total: "98 1/4 in",
    decimal: "8.1875 ft",
    metric: "2495.55 mm",
  })
})
test("borrows a foot, handles reversed cuts and cancels exactly", () => {
  const a = length("6", ""),
    b = length("2", "7.5")
  expect(calculate(a, b, true, "en").primary).toBe("3 ft 4 1/2 in")
  expect(calculate(b, a, true, "en").primary).toBe("−(3 ft 4 1/2 in)")
  expect(calculate(a, length("", "72"), true, "en").primary).toBe("0 in")
  expect(calculate(length("", "0"), length("", "1/3"), true, "en")).toEqual({
    primary: "−1/3 in",
    total: "−1/3 in",
    decimal: "≈ −0.027778 ft",
    metric: "≈ −8.466667 mm",
  })
})
test("supports local decimals, Arabic digits and large whole values", () => {
  expect(
    calculate(length("١", "٦", "ar"), length("", "6,0", "de"), false, "de")
      .primary
  ).toBe("2 ft")
  expect(
    calculate(length("9007199254740993", "6"), length("0", ""), false, "de")
      .decimal
  ).toBe("9007199254740993,5 ft")
})
test("distinguishes empty measurements and invalid fields", () => {
  expect(length("", " ")).toBeUndefined()
  expect(readLength({ feet: "1.1", inches: "-1/-2" }, "en").errors).toEqual({
    feet: "feetError",
    inches: "inchesError",
  })
  expect(
    readLength({ feet: "9".repeat(31), inches: "1/0" }, "en").errors
  ).toEqual({ feet: "long", inches: "zero" })
})
test("swaps measurements and hides stale results until corrected", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.subtract)
  click(m.swap)
  expect(screen.getByText("−(3 ft 3 1/4 in)")).toBeDefined()
  const input = screen.getAllByLabelText("Inches (in)")[0]!
  fireEvent.change(input, { target: { value: "1/0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeDefined()
  click(m.example)
  expect(screen.getByText("8 ft 2 1/4 in")).toBeDefined()
})

test("reads Thai digits and rejects ambiguous thousands separators", () => {
  expect(length("๕", "๘.๗๕", "th")).toEqual(length("5", "8¾"))
  expect(length("", "1.000", "de")).toBeUndefined()
  expect(length("", "1,000", "de")).toEqual(length("", "1"))
  expect(length("", "8.75", "de")).toEqual(length("", "8¾"))
})
