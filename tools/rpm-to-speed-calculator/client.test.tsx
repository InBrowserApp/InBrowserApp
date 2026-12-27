import { cleanup, fireEvent, screen, render } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import { example, calculate, type Inputs } from "./core/speed"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const sample = example("en")
function run(changes: Partial<Inputs> = {}) {
  return calculate({ ...sample, ...changes }, "en")
}
test("uses nominal tire circumference and includes the final drive once", () => {
  expect(run().circumference).toBe("1985.17 mm")
  expect(run().rows?.at(-1)).toEqual(["5", "3.2", "2687"])
  expect(run({ known: "rpm" }).rows?.at(-1)).toEqual([
    "5",
    "3.2",
    "111.67",
    "69.39",
  ])
  expect(run({ tire: "P205/55 ZR16 91W XL" })).toEqual(run())
  expect(calculate(example("de"), "de").rows?.at(-1)).toEqual([
    "5",
    "3,2",
    "2687",
  ])
})
test("handles mph, measured tires and small or zero values", () => {
  const measured = { method: "measured", measured: "2000" } as const
  expect(
    run({ ...measured, gears: ["1"], speed: "60", unit: "mph" }).rows?.[0]
  ).toEqual(["1", "4", "3219"])
  expect(run({ speed: "0" }).rows?.[0]?.[2]).toBe("0")
  expect(run({ gears: ["0.000000001"] }).rows?.[0]?.[2]).toContain("E")
  expect(run({ speed: "999999999999" }).rows?.[0]?.[2]).toContain("E")
  expect(run({ speed: "１００" })).toEqual(run())
})
test("excludes invalid or incomplete inputs", () => {
  for (const value of ["0", "-1", "1,000", "1e3", "1234567890123"]) {
    expect(run({ gears: [value], final: value }).invalid).toEqual([
      "final",
      "gear0",
    ])
  }
  expect(run({ method: "measured", measured: "0" }).invalid).toEqual([
    "measured",
  ])
  expect(run({ tire: "x".repeat(65) }).codeError).toBe(true)
  expect(run({ tire: "" }).codeError).toBe(false)
  expect(run({ speed: "-1" }).invalid).toEqual(["speed"])
  expect(run({ gears: [""] }).rows).toBeUndefined()
})
test("updates each gear, changes input mode, clears and restores the example", () => {
  render(<Tool messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText("2687")
  change(m.unit, "mph")
  change(m.speed, "60")
  change(m.tire, "wrong")
  screen.getByText(m.codeError)
  change(m.method, "measured")
  change(m.measured + " (mm)", "2000")
  screen.getByText("3219")
  change(m.known, "rpm")
  screen.getByText("112.5")
  click(m.add)
  screen.getByText(m.empty)
  change("Gear 6", "0")
  screen.getByText(m.invalid)
  change("Gear 6", "0.5")
  screen.getByText("180")
  click(m.remove)
  expect(screen.queryByText("180")).toBeNull()
  click(m.clear)
  expect(
    screen.getByRole("button", { name: m.remove }).hasAttribute("disabled")
  ).toBe(true)
  click(m.example)
  screen.getByText("2687")
})

test("preserves measured input and rounds decimal strings without losing precision", () => {
  const measured = run({
    method: "measured",
    measured: "1985.175",
    known: "rpm",
    rpm: "1900",
  })
  expect(measured.circumference).toBe("1985.175 mm")
  expect(measured.rows?.[0]?.[2]).toBe("16.16")
  expect(
    run({ final: "123456789013", gears: ["0.123456"] }).rows?.[0]?.[1]
  ).toBe("15241481344.388928")
})
