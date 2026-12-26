import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Inputs } from "./core/spl"
import m from "./messages/en.json"

const run = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)

test("four times the power offsets twice the distance", () => {
  const result = run({}).result!
  expect(result.level).toBeCloseTo(90)
  expect(result.change).toBeCloseTo(-6.0206, 4)
  expect(result.required).toBeCloseTo(0.4)
  expect(run({ distance: "4", power: "16" }).result?.level).toBeCloseTo(90)
  expect(run({ distance: "4" }).result?.required).toBeCloseTo(1.6)
})
test("normalizes voltage sensitivity using nominal impedance", () => {
  const r = run({
    reference: "2.83 V",
    impedance: "4",
    distance: "1",
    target: "90",
  }).result!
  expect(r.required).toBeCloseTo(2.002225, 6)
  expect(r.normalized).toBeCloseTo(86.98487, 4)
  expect(run({ impedance: "invalid" }).result?.normalized).toBe(90)
})
test("uses local decimals, native digits and international feet", () => {
  const ft = run({ unit: "ft", distance: "10", power: "２,５" }, "de").result!
  const meters = run({ distance: "3.048", power: "2.5" }).result!
  expect(ft.level).toBeCloseTo(meters.level!, 10)
  expect(run({ distance: "๑" }, "th").result?.change).toBeCloseTo(0)
  expect(run({ distance: "0.5" }).result?.change).toBeCloseTo(6.0206, 4)
})
test("zero dB is valid, zero watts or missing inputs are not", () => {
  expect(run({ sensitivity: "0", target: "0" }).result?.required).toBe(4)
  for (const changes of [
    { distance: "0" },
    { reference: "2.83 V", impedance: "-1" },
    { target: "201" },
    { sensitivity: "-1" },
    { power: "0" },
    { power: "1e5" },
    { power: "1".repeat(21) },
    { power: "no" },
  ]) {
    const r = run(changes)
    expect(Object.values(r.invalid).some(Boolean)).toBe(true)
  }
  for (const key of ["sensitivity", "impedance", "distance"]) {
    const r = run({ reference: "2.83 V", [key]: "" })
    expect(r.result).toBeUndefined()
    expect(Object.values(r.invalid).some(Boolean)).toBe(false)
  }
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("copies the estimate and clears irrelevant errors after reference changes", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("0.4 W"))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Listening distance · 2 m\nAmplifier power · 4 W\nTarget sound level · 80 dB SPL"
    )
  )
  const ref = screen.getByLabelText(m.reference)
  fireEvent.change(ref, { target: { value: "2.83 V" } })
  fireEvent.change(screen.getByLabelText(/Nominal impedance/), {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(ref, { target: { value: "1 W" } })
  expect(screen.getByText("90 dB SPL")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "ft" } })
  expect(screen.queryByText("90 dB SPL")).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("90 dB SPL")).toBeTruthy()
})

test("keeps the independent estimate and labels the remaining quantity", () => {
  render(<Client lang="en" messages={m} />)
  const power = screen.getByLabelText(/Amplifier power/)
  const target = screen.getByLabelText(/Target sound level/)
  fireEvent.change(target, { target: { value: "" } })
  expect(screen.getByText("90 dB SPL")).toBeTruthy()
  expect(screen.queryByText(m.required)).toBeNull()
  fireEvent.change(power, { target: { value: "" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(target, { target: { value: "80" } })
  expect(screen.getByRole("heading").textContent).toBe(m.required)
  expect(screen.getByText("0.4 W")).toBeTruthy()
  fireEvent.change(power, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.getByRole("status").textContent).toContain("0.4 W")
})
