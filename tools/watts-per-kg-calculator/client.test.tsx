import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Tool from "./client"
import { calculate, format, type Inputs } from "./core/power"
import m from "./messages/en.json"

afterEach(cleanup)
const base: Inputs = { weight: "75", unit: "kg", power: "250", target: "3.5" }
test("uses unrounded power and exact international pounds", () => {
  const r = calculate(base, "lb", "en")
  expect(r.displayWeight).toBe("165.3467")
  expect(format(r.ratio!, "en")).toBe("≈ 3.33")
  expect(r.required?.toString()).toBe("262.5")
  expect(r.gap?.toString()).toBe("12.5")
  const lb = calculate(
    { ...base, weight: "150", unit: "lb", target: "3,7" },
    "kg",
    "de"
  )
  expect(lb.displayWeight).toBe("68,038856")
  expect(lb.required?.toString()).toBe("251.74376535")
  const near = calculate({ ...base, power: "262.4999" }, "kg", "en")
  expect(format(near.ratio!, "en")).toBe("≈ 3.5")
  expect(format(near.gap!, "en")).toBe("0.0001")
})
test("supports localized decimals, rejects invalid fields independently", () => {
  const r = calculate(
    { weight: "٧٥", unit: "kg", power: "٠", target: "٣٫٥" },
    "kg",
    "ar"
  )
  expect(r.ratio?.isZero()).toBe(true)
  expect(r.required?.toString()).toBe("262.5")
  const tiny = "0.00000000000000001"
  expect(
    calculate({ ...base, power: "0".repeat(1000) }, "kg", "en").errors.power
  ).toBe(true)
  for (const bad of ["-1", "2e7", "12345678901234567", tiny, "oops"]) {
    expect(
      calculate(
        { weight: bad, unit: "lb", power: bad, target: bad },
        "kg",
        "en"
      ).errors
    ).toEqual({ weight: true, target: true, power: true })
  }
})
test("converts only the displayed weight and handles both directions", () => {
  render(<Tool messages={m} lang="en" />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const button = (name: string) => screen.getByRole("button", { name })
  const click = (name: string) => fireEvent.click(button(name))
  const shown = (text: string) => expect(screen.getByText(text)).toBeTruthy()
  shown(m.empty)
  click(m.example)
  shown("≈ 3.33 W/kg")
  shown(m.below)
  click("lb")
  expect(screen.getByLabelText(m.weight)).toHaveProperty("value", "165.3467")
  edit(m.power, "262.5")
  shown(m.met)
  click("kg")
  expect(screen.getByLabelText(m.weight)).toHaveProperty("value", "75")
  edit(m.power, "270")
  shown(m.above)
  shown("7.5 W")
  edit(m.power, "")
  shown("262.5 W")
  edit(m.target, "0")
  shown(m.targetError)
  edit(m.target, "3.500000000000000")
  shown("262.5 W")
  edit(m.target, "")
  edit(m.power, "300")
  shown("4 W/kg")
  edit(m.target, "bad")
  expect(button(m.copy)).toHaveProperty("disabled", false)
  edit(m.weight, "0")
  shown(m.weightError)
  edit(m.power, "-20")
  shown(m.powerError)
  click("lb")
  click(m.clear)
  shown(m.empty)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  edit(m.weight, "150")
  edit(m.power, "200")
  shown("≈ 2.94 W/kg")
})
