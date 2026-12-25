import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, type Settings, type Values } from "./core/power"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
function run(
  settings: Partial<Settings>,
  values: Partial<Values> = {},
  lang = "en"
) {
  return calculate(
    { voltage: "120", power: "1500", current: "10", factor: "1", ...values },
    {
      target: "current",
      unit: "W",
      supply: "single",
      reference: "lines",
      ...settings,
    },
    lang
  )
}
test("computes running current and apparent power from real input watts", () => {
  expect(run({})).toMatchObject({ result: "12.5 A", apparent: "1500 VA" })
  expect(
    run({ unit: "kW" }, { power: "1,5", factor: "0.8" }, "de")
  ).toMatchObject({ result: "15,625 A", apparent: "1875 VA" })
  expect(run({ supply: "dc" }, { factor: "1.3" })).toMatchObject({
    result: "12.5 A",
    formula: "I = P / V",
    apparent: undefined,
  })
  expect(
    run({ supply: "dc", target: "power" }, { current: "0.00000001" }).result
  ).toBe("1.2E-6 W")
})
test("distinguishes three-phase voltage measurements and total power", () => {
  expect(
    run({ target: "power", supply: "three" }, { voltage: "400", factor: "0.8" })
  ).toMatchObject({
    result: "5542.5626 W",
    apparent: "6928.2032 VA",
    formula: "P = √3 × V × I × PF",
  })
  expect(
    run(
      { supply: "three", reference: "neutral" },
      { voltage: "230", power: "5520", factor: "0.8" }
    )
  ).toMatchObject({ result: "10 A", formula: "I = P / (3 × V × PF)" })
})
test("omits incomplete results and rejects invalid values and ambiguous grouping", () => {
  expect(run({}, { factor: " " }).result).toBeUndefined()
  expect(run({}, { power: "-3", voltage: "0", factor: "1.01" }).errors).toEqual(
    { power: "invalid", voltage: "invalid", factor: "range" }
  )
  for (const power of [
    "1.500",
    "\u200e1.500",
    "watts",
    "1e3",
    "12345678901234567",
  ])
    expect(run({}, { power }, "de").errors.power).toBe("invalid")
})
test("switches direction and supply, clears and restores the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fill(m.factor, "2")
  expect(screen.getByRole("status").textContent).toBe(m.range)
  click(m.dc)
  expect(screen.getByText("12.5 A")).toBeTruthy()
  click("A → W")
  fill(m.current, "3")
  expect(screen.getByText("360 W")).toBeTruthy()
  click(m.clear)
  expect(screen.queryByText("360 W")).toBeNull()
  click(m.example)
  expect(screen.getByText("12.5 A")).toBeTruthy()
})
