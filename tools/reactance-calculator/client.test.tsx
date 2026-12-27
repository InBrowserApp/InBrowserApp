import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example, defaults } from "./reactance"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("distinguishes positive reactance magnitudes from signed imaginary impedances", () => {
  expect(
    calculate("capacitance", "reactance", example, defaults, "en").result
  ).toEqual({
    value: "1591.54943",
    formula: "X = 1 / (2πfC)",
    impedance: "Z = −j1591.54943 Ω",
  })
  expect(
    calculate("inductance", "reactance", example, defaults, "en").result
  ).toEqual({
    value: "62.8318531",
    formula: "X = 2πfL",
    impedance: "Z = +j62.8318531 Ω",
  })
})
test("solves for components and frequency in engineering units", () => {
  const selected = { ...defaults, capacitance: "µF" }
  expect(
    calculate("capacitance", "capacitance", example, selected, "en").result
      ?.value
  ).toBe("1.59154943")
  expect(
    calculate("inductance", "inductance", example, selected, "en").result?.value
  ).toBe("15.9154943")
  expect(
    calculate("inductance", "frequency", example, selected, "en").result?.value
  ).toBe("1.59154943")
  expect(
    calculate("capacitance", "frequency", example, defaults, "en").result?.value
  ).toBe("15.9154943")
  expect(
    calculate(
      "capacitance",
      "reactance",
      { ...example, frequency: "0.0000001" },
      { ...defaults, capacitance: "pF" },
      "en"
    ).result?.value
  ).toBe("1.59154943E13")
})
test("handles decimal commas and full-width digits and rejects invalid AC inputs", () => {
  expect(
    calculate(
      "inductance",
      "reactance",
      { ...example, inductance: "０，５" },
      defaults,
      "de"
    ).result?.value
  ).toBe("3,14159265")
  for (const frequency of ["0", "-3", "4x", "1e999", "1234567890123456"]) {
    expect(
      calculate(
        "capacitance",
        "reactance",
        { ...example, frequency },
        defaults,
        "en"
      ).invalid
    ).toEqual(["frequency"])
  }
  expect(
    calculate(
      "capacitance",
      "reactance",
      { ...example, frequency: "" },
      defaults,
      "en"
    ).result
  ).toBeUndefined()
})
test("accepts grouped examples and reuses scientific results for inverse calculations", () => {
  for (const lang of ["fr", "sv", "pl", "no", "ru"]) {
    const reactance = "1 591,55"
    expect(
      calculate(
        "capacitance",
        "frequency",
        { ...example, reactance },
        defaults,
        lang
      ).result?.value
    ).toBe("0,999999642")
    expect(
      calculate(
        "capacitance",
        "frequency",
        { ...example, reactance: "1 59,55" },
        defaults,
        lang
      ).invalid
    ).toEqual(["reactance"])
  }
  const selected = { ...defaults, capacitance: "pF" }
  for (const lang of ["en", "sv", "ar", "fr"]) {
    const reactance = calculate(
      "capacitance",
      "reactance",
      { ...example, frequency: "1E-7" },
      selected,
      lang
    ).result!.value
    expect(reactance).toBe("1.59154943E13")
    expect(
      calculate(
        "capacitance",
        "frequency",
        { ...example, reactance },
        selected,
        lang
      ).result?.value
    ).toBe("1E-7")
  }
})
test("keeps input units independent of result units and clears stale results", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change("Unit for " + m.reactance, "kΩ")
  screen.getByText("1.59154943")
  change(m.solve, "capacitance")
  screen.getByText("Z = −j100 Ω")
  click(m.inductor)
  screen.getByText(m.lags)
  screen.getByText("15.9154943")
  change("Unit for " + m.frequency, "Hz")
  screen.getByText("15915.4943")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(expect.stringContaining("15915.4943 mH"))
  change(m.frequency, "0")
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.copied)).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  change(m.solve, "reactance")
  click(m.capacitor)
  screen.getByText("1591.54943")
})
