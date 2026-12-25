import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import DimensionalWeightCalculator from "./client"
import { calculate } from "./core/weight"
import m from "./messages/en.json"

afterEach(cleanup)

const parcel = {
  length: "50",
  width: "40",
  height: "30",
  divisor: "5000",
  actual: "8",
}
test("compares before rounding and accepts localized measurements", () => {
  const metric = calculate({ ...parcel, length: "٥٠٫٥", actual: "١٢٫١٢" }, "ar")
  expect(metric.dim?.toString()).toBe("12.12")
  expect(metric.basis).toBe("equal")
  const adjusted = calculate(
    { ...parcel, divisor: "6.000", actual: "10,00001" },
    "de"
  )
  expect(adjusted.basis).toBe("heavier")
  expect(adjusted.chargeable?.toString()).toBe("10.00001")
  expect(
    calculate({ ...parcel, actual: "-1" }, "en").chargeable
  ).toBeUndefined()
})

function start() {
  render(<DimensionalWeightCalculator lang="en" messages={m} />)
}
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("keeps separate unit entries and clears measurements without losing the divisor", () => {
  start()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByText("12 kg")).toHaveLength(2)
  expect(screen.getByText(m.larger)).toBeTruthy()
  change(m.divisor, "6000")
  change(m.actual, "15")
  expect(screen.getByText("10 kg")).toBeTruthy()
  expect(screen.getByText("15 kg")).toBeTruthy()
  fireEvent.click(screen.getByText("in / lb"))
  expect(screen.getByDisplayValue("139")).toBeTruthy()
  expect(screen.getByText(m.prompt)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByText("≈ 20.1439 lb")).toHaveLength(2)
  fireEvent.click(screen.getByText("cm / kg"))
  expect(screen.getByText("15 kg")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByDisplayValue("6000")).toBeTruthy()
  expect(screen.queryByText("15 kg")).toBeNull()
})

test("withdraws invalid results and recovers without requiring scale weight", () => {
  start()
  fireEvent.click(screen.getByText(m.example))
  change(m.divisor, "0")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.queryByText(m.chargeable)).toBeNull()
  change(m.divisor, "5000")
  change(m.actual, "kg")
  expect(screen.getByText("12 kg")).toBeTruthy()
  expect(screen.getByLabelText(m.actual).getAttribute("aria-invalid")).toBe(
    "true"
  )
  change(m.actual, "")
  expect(screen.getByText(m.compare)).toBeTruthy()
  change(m.length, "0.0001")
  expect(screen.getByText("2.4E-5 kg")).toBeTruthy()
})

test("keeps finite products outside the native number range in scientific notation", () => {
  start()
  change(m.length, "1e200")
  change(m.width, "1e200")
  change(m.height, "1")
  change(m.divisor, "1")
  expect(screen.getByText("1e+400 kg")).toBeTruthy()
  change(m.length, "1e-200")
  change(m.width, "1e-200")
  expect(screen.getByText("1e-400 kg")).toBeTruthy()
})
