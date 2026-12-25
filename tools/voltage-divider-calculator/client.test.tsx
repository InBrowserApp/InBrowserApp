import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import {
  calculate,
  type Values,
  type Scales,
  type Target,
} from "./core/divider"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

const scales: Scales = { top: "kΩ", bottom: "kΩ", load: "kΩ" }
const sample = { vin: "5", out: "2.5", top: "10", bottom: "10", load: "" }
function solve(target: Target, values: Partial<Values> = {}) {
  return calculate({ ...sample, ...values }, scales, target, "en")
}

test("computes the tap voltage, source current and open-circuit voltage", () => {
  expect(solve("out").result).toMatchObject({
    out: "2.5 V",
    current: "0.25 mA",
  })
  expect(solve("out", { load: "10" }).result).toMatchObject({
    out: "1.66667 V",
    unloaded: "2.5 V",
    current: "0.333333 mA",
  })
  expect(
    calculate(
      { ...sample, top: "500", bottom: "0,5", load: "1" },
      { top: "Ω", bottom: "kΩ", load: "MΩ" },
      "out",
      "de"
    ).result
  ).toMatchObject({ top: "500 Ω", unloaded: "2,5 V" })
})
test("sizes either resistor, with and without a load", () => {
  expect(solve("bottom", { top: "15", out: "2" }).result?.bottom).toBe("10 kΩ")
  expect(solve("bottom", { load: "20" }).result?.bottom).toBe("20 kΩ")
  expect(solve("top", { load: "10" }).result?.top).toBe("5 kΩ")
  expect(solve("top", { bottom: "1000" }).result?.top).toBe("1 MΩ")
  expect(solve("out", { vin: "0.000001" }).result?.out).toBe("5E-7 V")
})
test("rejects impossible targets and malformed inputs without stale results", () => {
  expect(solve("bottom", { load: "10" }).error).toBe("limit")
  expect(solve("bottom", { load: "10.000000001" }).result).toBeDefined()
  expect(solve("top", { out: "5" }).error).toBe("range")
  expect(
    solve("out", { vin: "-1", top: "0", bottom: "5e3", load: "1".repeat(17) })
      .invalid
  ).toEqual(["vin", "top", "bottom", "load"])
  expect(solve("top", { out: "" }).result).toBeUndefined()
  expect(solve("out", { vin: "" }).result).toBeUndefined()
  expect(solve("bottom", { top: "" }).result).toBeUndefined()
  expect(solve("out", { top: "" }).result).toBeUndefined()
  expect(solve("top", { bottom: "" }).result).toBeUndefined()
})
test("switches targets, units and resets the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.change(screen.getByLabelText(/Load resistance/), {
    target: { value: "10" },
  })
  expect(screen.getByText("1.66667 V")).toBeTruthy()
  fireEvent.click(button("R2"))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.change(screen.getByLabelText("RL Unit"), {
    target: { value: "MΩ" },
  })
  expect(screen.getByText("10.01 kΩ")).toBeTruthy()
  fireEvent.click(button(m.reset))
  expect(screen.getByText("2.5 V")).toBeTruthy()
})

test("copies the exact target near the load limit and preserves input units", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    render(<Calculator lang="en" messages={m} />)
    fireEvent.click(screen.getByRole("button", { name: "R2" }))
    fireEvent.change(screen.getByLabelText(/Output voltage/), {
      target: { value: "2.4999999" },
    })
    fireEvent.change(screen.getByLabelText(/Load resistance/), {
      target: { value: "10" },
    })
    fireEvent.change(screen.getByLabelText("R1 Unit"), {
      target: { value: "Ω" },
    })
    fireEvent.change(screen.getByLabelText(/Upper resistor/), {
      target: { value: "10000" },
    })
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Vout = 2.4999999 V\nR1 = 10000 Ω")
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
