import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import WavelengthCalculator from "./client"
import { calculate } from "./core/wave"
import m from "./messages/en.json"

afterEach(cleanup)
const units = { speed: "m/s", frequency: "Hz", wavelength: "m" }
const values = { speed: "343", frequency: "1000", wavelength: "0.343" }

test("solves all three quantities and keeps the period tied to frequency", () => {
  for (const [target, result] of Object.entries(values)) {
    expect(
      calculate(target as keyof typeof values, values, units, "en")
    ).toMatchObject({ result, period: "1 ms" })
  }
  const light = calculate(
    "frequency",
    { ...values, speed: "299792458", wavelength: "532" },
    { ...units, frequency: "THz", wavelength: "nm" },
    "en"
  )
  expect(light.result).toBe("563.5196579")
  expect(light.period).toBe("1.774560986 fs")
})

test("respects decimal separators, avoids ambiguous grouping and rejects nonpositive data", () => {
  for (const frequency of ["0", "-1", "abc", "1.000", "1e9", "1".repeat(21)]) {
    expect(
      calculate("wavelength", { ...values, frequency }, units, "de").invalid
    ).toEqual(["frequency"])
  }
  expect(
    calculate("wavelength", { ...values, frequency: "1,000" }, units, "de")
      .result
  ).toBe("343")
  expect(
    calculate(
      "wavelength",
      { ...values, frequency: "5.347", speed: "5347" },
      units,
      "fr"
    ).result
  ).toBe("1000")
  for (const frequency of ["0.5", "0,5"]) {
    expect(
      calculate("wavelength", { ...values, frequency }, units, "de").result
    ).toBe("686")
  }
  expect(
    calculate(
      "wavelength",
      { ...values, frequency: "0.0000000000001" },
      units,
      "en"
    ).result
  ).toBe("3.43E15")
})

test("keeps source units independent of output conversions and recovers after clearing", () => {
  const { container } = render(<WavelengthCalculator messages={m} lang="en" />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const result = () => container.querySelector("output")?.textContent
  expect(result()).toBe("2.99792458")
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.frequency))
  expect(result()).toBe("—")
  click(m.example)
  edit(m.medium, "sound")
  edit("Unit for Frequency", "kHz")
  edit(m.frequency, "1")
  edit("Unit for Wavelength", "cm")
  expect(result()).toBe("34.3")
  edit(m.medium, "custom")
  edit(m.speed, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(result()).toBe("—")
  edit(m.speed, "1500")
  expect(result()).toBe("150")
  edit(m.solve, "speed")
  expect(result()).toBe("1000")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.example)
  expect(result()).toBe("100000000")
})
