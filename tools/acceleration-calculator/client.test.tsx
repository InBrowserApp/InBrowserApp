import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, fields, defaults } from "./core/acceleration"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const braking = { initial: "36", final: "0", acceleration: "-2", time: "5" }
test("solves each quantity during braking and keeps signed displacement", () => {
  for (const key of fields) {
    expect(calculate(key, braking, defaults, "en")).toMatchObject({
      result: braking[key],
      change: "-10 m/s",
      displacement: "25 m",
    })
  }
  expect(
    calculate(
      "acceleration",
      { ...braking, initial: "18", final: "−18", time: "4" },
      defaults,
      "en"
    )
  ).toMatchObject({ result: "-2.5", change: "-10 m/s", displacement: "0 m" })
})
test("converts acceleration, time and velocities independently", () => {
  expect(
    calculate(
      "final",
      { ...braking, initial: "0", acceleration: "1", time: "1000" },
      { ...defaults, time: "ms", final: "m/s", acceleration: "g₀" },
      "en"
    ).result
  ).toBe("9.80665")
  expect(
    calculate(
      "acceleration",
      { ...braking, initial: "0", final: "60", time: "6" },
      { ...defaults, final: "mph", acceleration: "ft/s²" },
      "en"
    ).result
  ).toBe("14.66666667")
})
test("distinguishes equal velocities, zero acceleration and inconsistent signs", () => {
  const mixed = { ...defaults, final: "m/s" }
  const constant = { ...braking, final: "10", acceleration: "0" }
  expect(calculate("acceleration", constant, mixed, "en").result).toBe("0")
  expect(calculate("time", constant, mixed, "en").error).toBe("zero")
  for (const patch of [
    { final: "0" },
    { acceleration: "2" },
    { final: "0", acceleration: "1" },
  ]) {
    expect(
      calculate("time", { ...constant, ...patch }, mixed, "en").error
    ).toBe("inconsistent")
  }
})
test("localizes decimals and validates known fields", () => {
  for (const time of ["0", "-1"])
    expect(
      calculate("initial", { ...braking, time }, defaults, "en").error
    ).toBe("positive")
  for (const initial of ["abc", "1e81", "1e-81", "3".repeat(21), "1,000"]) {
    expect(
      calculate("final", { ...braking, initial }, defaults, "en").invalid
    ).toEqual(["initial"])
  }
  expect(
    calculate(
      "acceleration",
      { ...braking, initial: "３,６", time: "๒" },
      defaults,
      "de"
    ).result
  ).toBe("-0,5")
  expect(
    calculate(
      "final",
      { ...braking, initial: "0", acceleration: "0.00000001", time: "1" },
      defaults,
      "en"
    ).result
  ).toBe("3.6E-8")
})
test("reuses localized scientific results in a different calculation", () => {
  for (const lang of ["sv", "en", "de", "ar"]) {
    const input = { ...braking, initial: "0", acceleration: "-1e-8", time: "1" }
    const final = calculate("final", input, defaults, lang).result!
    expect(calculate("time", { ...input, final }, defaults, lang).result).toBe(
      (1).toLocaleString(lang)
    )
  }
})
test("keeps input and answer units separate, copies, clears and restores", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("4")
  edit("Unit for Acceleration", "km/h/s")
  screen.getByText("14.4")
  edit(m.solve, "time")
  screen.getByText(m.empty)
  edit(m.acceleration, "\u202e4")
  screen.getByText("5")
  edit("Unit for Initial velocity", "m/s")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Displacement · 50 m")
  )
  edit(m.acceleration, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.inconsistent)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.acceleration))
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe("Elapsed time 5 s")
})
test("isolates formula and signed clipboard values for RTL", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066a = (v − u) / t\u2069")
  )
})
