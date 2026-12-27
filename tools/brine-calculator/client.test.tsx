import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, example } from "./core/brine"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("weighs US measures and validates only ingredients included in the basis", () => {
  for (const [water, unit] of [
    ["16", "US cup"],
    ["128", "US fl oz"],
    ["4", "US qt"],
    ["1", "US gal"],
  ] as const) {
    const result = calculate(
      { ...example, water, vegetables: "bad", percent: "２，５％" },
      "waterOnly",
      unit,
      "g",
      "de"
    ).result!
    expect(result.salt.toString()).toBe("94.6352946")
  }
  expect(
    calculate(
      { ...example, vegetables: "٢.٥" },
      "dry",
      "L",
      "lb",
      "ar"
    ).result!.ounces.toNumber()
  ).toBeCloseTo(0.8)
  for (const percent of [
    "0",
    "2%%",
    "%2%",
    "%",
    "-1",
    "1,000",
    "no",
    "100.1",
    "9".repeat(65),
  ]) {
    expect(
      calculate({ ...example, percent }, "combined", "L", "g", "en").errors
        .percent
    ).toBe("range")
  }
})

test("switches weight basis without losing entries, removes stale results and resets units", () => {
  render(<Client lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  const salt = (grams: number) =>
    expect(screen.getByText(grams + " g")).toBeTruthy()
  salt(20)
  fireEvent.click(screen.getByLabelText(m.waterOnly))
  salt(8)
  change(m.water, "-2")
  expect(screen.getByText(m.positive)).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.dry))
  salt(12)
  change(m.vegetableUnit, "kg")
  salt(12000)
  change(m.vegetables, "1e-8")
  expect(screen.getByText("2e-7 g")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.combined))
  expect(screen.getByText("—")).toBeTruthy()
  change(m.waterUnit, "oz")
  expect(screen.getByText(/1 US fl oz/)).toBeTruthy()
  change(m.water, "16")
  change(m.vegetables, "1")
  change(m.vegetableUnit, "lb")
  change(m.percent, "2.5%")
  salt(22.6796)
  change(m.vegetableUnit, "kg")
  change(m.percent, "2")
  change(m.waterUnit, "L")
  change(m.water, "1")
  change(m.vegetables, "1")
  salt(40)
  change(m.percent, "101")
  expect(screen.getByText(m.range)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.water))
  fireEvent.focus(screen.getByLabelText(m.water))
  fireEvent.click(screen.getByText(m.example))
  salt(20)
})

test("accepts a fluid ounce measure and Arabic percent sign", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.click(screen.getByLabelText(m.waterOnly))
  fireEvent.change(screen.getByLabelText(m.waterUnit), {
    target: { value: "US fl oz" },
  })
  fireEvent.change(screen.getByLabelText(m.water), { target: { value: "8" } })
  fireEvent.change(screen.getByLabelText(m.percent), {
    target: { value: "٢٫٥٪" },
  })
  expect(screen.getByText(/1 US fl oz/)).toBeTruthy()
  expect(
    screen.getByText(
      new Intl.NumberFormat("ar", { maximumSignificantDigits: 6 }).format(
        5.9147059125
      ) + " g"
    )
  ).toBeTruthy()
})
