import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, type Values } from "./core/led"
import m from "./messages/en.json"
afterEach(cleanup)
const example = { supply: "5", forward: "2", count: "1", current: "12" }
const run = (patch: Partial<Values> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)

test("uses the selected resistor for current and dissipation", () => {
  expect(run().result).toEqual({
    standard: "270 Ω",
    ideal: "250 Ω",
    drop: "3 V",
    actual: "11.1111 mA",
    power: "33.3333 mW",
  })
  expect(run({ supply: "12", count: "3", current: "20" }).result).toMatchObject(
    { standard: "300 Ω", actual: "20 mA", power: "120 mW" }
  )
})
test("keeps exact E24 values and rounds only up, including across decades", () => {
  expect(run({ supply: "11.1", current: "10" }).result?.standard).toBe("910 Ω")
  expect(run({ supply: "11.10000000001", current: "10" }).result).toMatchObject(
    { standard: "1 kΩ", ideal: "> 910 Ω" }
  )
  expect(run({ current: "0.001" }).result?.standard).toBe("3 MΩ")
  expect(run({ forward: "4.999999999" }).result?.standard).toBe("9.1E-8 Ω")
})
test("validates headroom, limits, integer count and localized values", () => {
  expect(run({ supply: "4", count: "2" }).error).toBe("low")
  expect(
    run({ supply: "25", forward: "0", count: "1.5", current: "31" }).invalid
  ).toEqual(["supply", "forward", "current", "count"])
  for (const current of ["1e1", "9".repeat(21), "bad", "-1"])
    expect(run({ current }).error).toBe("invalid")
  expect(run({ forward: "2,6", current: "10" }, "de").result?.standard).toBe(
    "240 Ω"
  )
  expect(run({ supply: "５", current: "๑๒" }).result?.standard).toBe("270 Ω")
})
test("updates immediately and clears old results after invalid input or reset", () => {
  render(<Client lang="en" messages={m} />)
  const output = screen.getByRole("status")
  expect(output.textContent).toBe("270 Ω")
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "3" } })
  expect(screen.getByRole("alert").textContent).toBe(m.low)
  expect(output.textContent).toBe("—")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(output.textContent).toBe("270 Ω")
})
