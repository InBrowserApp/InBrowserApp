import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, it, expect } from "vitest"
import Client from "./client"
import { calculate, type Inputs } from "./core/setting"
import m from "./messages/en.json"

afterEach(cleanup)
const sample = { torque: "120", length: "400", offset: "100", angle: "0" }
const solve = (change: Partial<Inputs>) =>
  calculate({ ...sample, ...change }, "en")

it("projects the offset along the wrench including exact cancellation", () => {
  expect(solve({}).result).toEqual({
    factor: "0.8",
    effective: "500",
    setting: "96",
  })
  expect(solve({ angle: "90°" }).result?.setting).toBe("120")
  expect(solve({ angle: "180" }).result?.setting).toBe("160")
  expect(solve({ angle: "60" }).result?.setting).toBe("106.666667")
  expect(solve({ angle: "120", offset: "800" }).errors.angle).toBe("geometry")
  expect(solve({ angle: "180", offset: "500" }).errors.angle).toBe("geometry")
  expect(
    solve({ angle: "90", offset: "999999999", length: "0.0001" }).result?.factor
  ).toBe("1")
})
it("handles localized numbers and rejects invalid measurements", () => {
  expect(
    calculate({ ...sample, torque: "１２，５", angle: "９０" }, "de").result
      ?.setting
  ).toBe("12,5")
  expect(
    calculate({ ...sample, torque: "١٢٠", angle: "٩٠" }, "ar").degrees
  ).toBe(90)
  for (const change of [
    { angle: "-1" },
    { angle: "180.0001" },
    { offset: "0" },
    { length: "0.00001" },
    { length: "1e4" },
    { torque: "0" },
    { torque: "1000000000" },
    { offset: "2".repeat(31) },
  ])
    expect(solve(change).result).toBeUndefined()
})
it("changes the setting, angle and units, recovers from errors and clears", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("96 N·m")).toBeTruthy()
  click("90°")
  edit(m.unit, "lbf·ft")
  expect(screen.getByText("120 lbf·ft")).toBeTruthy()
  click("180°")
  edit(m.length, "100")
  expect(screen.getByRole("alert").textContent).toBe(m.geometry)
  edit(m.angle, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.torque))
  cleanup()
  render(<Client lang="ar" messages={m} />)
  click(m.example)
  expect(screen.getByText(m.factor)).toBeTruthy()
})

it("preserves all input digits at a right angle", () => {
  const value = "999999999.9999"
  expect(solve({ torque: value, length: value, angle: "90" }).result).toEqual({
    setting: "999,999,999.9999",
    effective: "999,999,999.9999",
    factor: "1",
  })
})
