import { afterEach, expect, test } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, format, initial, example, blank } from "./core/frequency"

afterEach(cleanup)

test("angular frequency, cycles per second and time per cycle", () => {
  const r = calculate("frequency", "frequency", example, initial, "en").result!
  expect(r.angular.toNumber()).toBe(10)
  expect(r.frequency.toNumber()).toBeCloseTo(5 / Math.PI, 14)
  expect(r.period.toNumber()).toBeCloseTo(Math.PI / 5, 14)
  for (const target of ["mass", "stiffness"] as const)
    for (const given of ["period", "frequency"] as const) {
      const back = calculate(target, given, r, initial, "en").result!
      expect(back[target].toNumber()).toBe(Number(example[target]))
    }
})

test("local decimal comma, fullwidth digits and alternate units", () => {
  const r = calculate(
    "stiffness",
    "period",
    { ...blank, mass: "２０００", period: "５００，０" },
    {
      ...initial,
      mass: "g",
      stiffness: "N/mm",
      period: "ms",
      frequency: "kHz",
    },
    "de"
  ).result!
  expect(r.frequency.toNumber()).toBe(0.002)
  expect(r.stiffness.toNumber()).toBeCloseTo((32 * Math.PI ** 2) / 1000, 14)
  expect(format(r.stiffness, "de")).toBe("0,3158273408")
})

test("a one-pound mass and a one-pound-force per inch spring", () => {
  const r = calculate(
    "frequency",
    "frequency",
    { ...blank, mass: "1", stiffness: "1" },
    { ...initial, mass: "lb", stiffness: "lbf/in" },
    "en"
  ).result!
  expect(r.angular.toNumber()).toBeCloseTo(Math.sqrt(9.80665 / 0.0254), 13)
})

test("preserves small frequencies and rejects invalid values", () => {
  const run = (mass: string) =>
    calculate("frequency", "frequency", { ...example, mass }, initial, "en")
  expect(format(run("2e20").result!.angular, "en")).toBe("1e-9")
  expect(run(" ").errors).toEqual({})
  expect(run("1e101").errors.mass).toBe("range")
  expect(run("1".repeat(65)).errors.mass).toBe("tooLong")
  for (const n of ["1,000", "zero", "-1", "0"]) {
    expect(run(n).errors.mass).toBe("positive")
    expect(run(n).result).toBeUndefined()
  }
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("converts values and carries unrounded results across solve modes", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass + " · " + m.unit, "g")
  expect(screen.getByDisplayValue("2000")).toBeTruthy()
  change(m.frequency + " · " + m.unit, "kHz")
  expect(screen.getByText("0.001591549431")).toBeTruthy()
  change(m.solve, "mass")
  expect(screen.getByText("2000")).toBeTruthy()
  change(m.known, "period")
  expect(screen.getByDisplayValue("0.6283185307")).toBeTruthy()
  change(m.solve, "stiffness")
  expect(screen.getByText("200")).toBeTruthy()
  change(m.period, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText("200")).toBeNull()
  change(m.solve, "frequency")
  expect(screen.getByDisplayValue("2000")).toBeTruthy()
  expect(screen.getByText(m.empty)).toBeTruthy()
})
test("clears and reloads the example in an RTL locale", () => {
  render(<Client lang="ar" messages={m} />)
  const clear = screen.getByRole<HTMLButtonElement>("button", { name: m.clear })
  const load = screen.getByRole<HTMLButtonElement>("button", {
    name: m.example,
  })
  expect(load.disabled).toBe(true)
  fireEvent.click(clear)
  expect(clear.disabled).toBe(true)
  expect(load.disabled).toBe(false)
  expect(document.activeElement).toBe(screen.getByLabelText(m.mass))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(/rad\/s/)).toBeTruthy()
})

test("keeps the entered precision and accessible unit when switching unknowns", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass, "\u202e2.123456789123\u202c")
  change(m.solve, "stiffness")
  const mass = screen.getByRole("textbox", {
    name: m.mass,
    description: "kg",
  }) as HTMLInputElement
  expect(mass.value).toBe("2.123456789123")
  change(m.mass + " · " + m.unit, "g")
  screen.getByRole("textbox", { name: m.mass, description: "g" })
  change(m.frequency, "")
  change(m.solve, "frequency")
  change(m.mass + " · " + m.unit, "kg")
  expect(screen.getByDisplayValue("2.123456789")).toBeTruthy()
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("keeps the measured timing when switching with mass still missing", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.clear))
  change(m.solve, "stiffness")
  change(m.known, "period")
  expect((screen.getByLabelText(m.period) as HTMLInputElement).value).toBe("")
  change(m.known, "frequency")
  change(m.frequency + " · " + m.unit, "kHz")
  change(m.frequency, "0.002")
  change(m.known, "period")
  expect(screen.getByDisplayValue("0.5")).toBeTruthy()
  change(m.period + " · " + m.unit, "ms")
  change(m.known, "frequency")
  expect(screen.getByDisplayValue("0.002")).toBeTruthy()
  change(m.mass, "2")
  expect(screen.getByText("315.8273408")).toBeTruthy()
})

test("converting an accepted measurement to grams cannot put it out of range", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass, "2e100")
  screen.getByText("1e-49 rad/s")
  change(m.mass + " · " + m.unit, "g")
  screen.getByDisplayValue("2e103")
  screen.getByText("1e-49 rad/s")
  change(m.mass + " · " + m.unit, "kg")
  screen.getByDisplayValue("2e100")
})
