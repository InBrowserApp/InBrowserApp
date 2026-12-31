import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/crossover"
afterEach(cleanup)
test("uses the correct load for each component in both branches", () => {
  const { result } = calculate(
    { ...example, frequency: "2.500", woofer: "８", tweeter: "6,0" },
    "bw",
    "de"
  )
  expect(result?.seriesL).toBeCloseTo(0.720253, 6)
  expect(result?.shuntC).toBeCloseTo(5.626977, 6)
  expect(result?.seriesC).toBeCloseTo(7.502636, 6)
  expect(result?.shuntL).toBeCloseTo(0.54019, 6)
  const first = calculate(example, "first", "en").result!
  expect(first.shuntC).toBeUndefined()
  expect(first.shuntL).toBeUndefined()
  const lr = calculate(example, "lr", "en").result!
  expect(lr.seriesL).toBeCloseTo(first.seriesL * 2)
  expect(lr.seriesC).toBeCloseTo(first.seriesC / 2)
})
test("distinguishes empty and invalid fields and accepts inclusive boundaries", () => {
  expect(calculate({ ...example, woofer: "" }, "first", "en")).toEqual({
    errors: {},
  })
  expect(
    calculate({ frequency: "bad", woofer: "0.9", tweeter: "101" }, "bw", "en")
      .errors
  ).toEqual({
    frequency: "badFrequency",
    woofer: "badLoad",
    tweeter: "badLoad",
  })
  expect(
    calculate({ ...example, tweeter: "" }, "bw", "en").result
  ).toBeUndefined()
  for (const frequency of ["10", "40000"])
    expect(
      calculate({ frequency, woofer: "1", tweeter: "100" }, "bw", "en").result
    ).toBeDefined()
  for (const frequency of ["9", "40001"])
    expect(
      calculate({ ...example, frequency }, "first", "en").errors.frequency
    ).toBe("badFrequency")
})
test("switches the diagram and values, disables invalid copies and restores defaults", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  expect(screen.getByText("7.503 µF")).toBeTruthy()
  fireEvent.click(button(m.first))
  expect(document.querySelectorAll("dd")).toHaveLength(2)
  expect(screen.getByText("0.5093 mH")).toBeTruthy()
  fireEvent.click(button(m.lr))
  expect(screen.getByText("3.979 µF")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.frequency + " (Hz)"), {
    target: { value: "-2" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.badFrequency)
  expect((button(m.copy) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.click(button(m.reset))
  expect(screen.getByText("7.503 µF")).toBeTruthy()
})

test("handles space-grouped crossover values without stripping invalid separators", () => {
  for (const lang of ["no", "pl", "ru", "sv", "es", "fr"]) {
    for (const frequency of ["2 500", "2\u00a0500", "2\u202f500"])
      expect(calculate({ ...example, frequency }, "bw", lang).result).toEqual(
        calculate(example, "bw", lang).result
      )
    expect(
      calculate({ ...example, frequency: "40 000" }, "first", lang).result
    ).toBeDefined()
    expect(
      calculate({ ...example, frequency: "2 50" }, "first", lang).errors
        .frequency
    ).toBe("badFrequency")
  }
})
