import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { calculate, defaults, type Inputs } from "./pressure"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const at = (values: Partial<Inputs> = {}, unit = "m") =>
  calculate({ ...defaults("en"), ...values }, "depth", unit, "en")
test("uses the liquid column for gauge pressure and adds local air pressure once", () => {
  expect(at().result!.gauge.toString()).toBe("98.0665")
  expect(at().result!.absolute.toString()).toBe("199.3915")
  expect(at({ air: "80", depth: "0" }).result!.absolute.toNumber()).toBe(80)
  expect(at({ density: "1025", air: "80" }).result!.gauge.toNumber()).toBe(
    100.5181625
  )
  expect(at({ depth: "１２０" }, "in").result!.depth.toNumber()).toBe(3.048)
})
test("recovers head in multiple units without using the air pressure", () => {
  for (const [unit, gauge] of Object.entries({
    bar: "0.980665",
    kPa: "98.0665",
    Pa: "98066.5",
    MPa: "0.0980665",
    psi: "14.22334330712",
  })) {
    const { result } = calculate(
      { ...defaults("en"), gauge, air: "90" },
      "gauge",
      unit,
      "en"
    )
    expect(result!.depth.toNumber()).toBeCloseTo(10, 10)
  }
  expect(
    calculate(
      { ...defaults("en"), gauge: "1" },
      "gauge",
      "atm",
      "en"
    ).result!.gauge.toNumber()
  ).toBe(101.325)
})
test("rejects invalid values and empty measurements, allows localized decimals", () => {
  for (const key of ["air", "density", "depth"]) {
    for (const v of ["-1", "abc", "1e150", "12345678901234567"])
      expect(at({ [key]: v }).result).toBeUndefined()
    expect(at({ [key]: "" }).errors).toEqual({})
  }
  expect(at({ density: "0", air: "0" }).errors).toEqual({
    density: "positive",
    air: "positive",
  })
  expect(
    calculate(
      { ...defaults("de"), depth: "1,5" },
      "depth",
      "m",
      "de"
    ).result!.gauge.toNumber()
  ).toBe(14.709975)
})
test("remembers readings and units, supports custom density, and clears stale answers", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("14.2233433")).toBeTruthy()
  click(m.sea)
  expect(screen.getByDisplayValue("1025")).toBeTruthy()
  click(m.fresh)
  change(m.unit, "ft")
  change(m.depth, "100")
  expect(screen.getByText("30.48 m / 100 ft")).toBeTruthy()
  click(m.gauge)
  change(m.unit, "bar")
  change(m.gauge, "0.980665")
  expect(screen.getByText("10 m / 32.808399 ft")).toBeTruthy()
  change(m.density + " (kg/m³)", "500")
  expect(screen.getByText("20 m / 65.6167979 ft")).toBeTruthy()
  change(m.gauge, "-5")
  expect(screen.getByRole("alert").textContent).toContain(m.nonnegative)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.gauge, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.depth)
  expect(screen.getByDisplayValue("ft")).toBeTruthy()
  click(m.reset)
  expect(screen.getByText("199.3915")).toBeTruthy()
})
test("accepts Arabic digits and formats small nonzero readings", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.depth), {
    target: { value: "٠٫٠٠٠٠٠٠١" },
  })
  expect(screen.getByRole("status").textContent).toContain(
    (9.80665e-7).toLocaleString("ar", {
      notation: "scientific",
      maximumSignificantDigits: 9,
    })
  )
})
test.each(["de", "sv", "ar", "no"])(
  "reads back localized scientific notation in %s",
  (lang) => {
    const tiny = (9.80665e-7).toLocaleString(lang, {
      notation: "scientific",
      maximumSignificantDigits: 9,
    })
    const { result } = calculate(
      { ...defaults(lang), gauge: tiny },
      "gauge",
      "kPa",
      lang
    )
    expect(result!.depth.toNumber()).toBe(1e-7)
  }
)
