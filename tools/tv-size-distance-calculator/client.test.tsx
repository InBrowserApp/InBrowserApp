import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, example } from "./core/viewing"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
test("uses horizontal panel width for the viewing angle and inverts both bounds", () => {
  const tv = calculate(example("en"), "en")
  expect(tv.angle).toBeCloseTo(32.11102766, 7)
  expect(tv.panel![0]).toBeCloseTo(1.438971, 6)
  expect(tv.panel![1]).toBeCloseTo(0.809421, 6)
  expect(tv.size![0]).toBeCloseTo(60.51788, 5)
  expect(tv.size![1]).toBeCloseTo(82.20479, 5)
  tv.seating!.forEach((distance, i) => {
    const result = calculate(
      { ...example("en"), distance: String(distance) },
      "en"
    )
    expect(result.angle).toBeCloseTo(i ? 30 : 40, 10)
    expect(result.size![1 - i]).toBeCloseTo(65, 10)
  })
})
test("supports local values and leaves independent results available", () => {
  const tv = calculate({ distance: "٨", unit: "ft", diagonal: "٦٥" }, "ar")
  expect(tv.meters).toBeCloseTo(2.4384)
  expect(
    calculate({ distance: "２．５", unit: "m", diagonal: "６５" }, "ja").angle
  ).toBeCloseTo(32.111)
  expect(
    calculate({ distance: "๒.๕", unit: "m", diagonal: "๖๕" }, "th").angle
  ).toBeCloseTo(32.111)
  for (const raw of ["0", "-2", "abc", "1e8"]) {
    const invalid = calculate({ ...example("fr"), diagonal: raw }, "fr")
    expect(invalid.diagonalError).toBe(true)
    expect(invalid.panel).toBeUndefined()
    expect(invalid.size![0]).toBeCloseTo(60.52)
  }
})
test("switches units without drift, changes the TV and recovers from invalid or missing inputs", () => {
  render(<Tool messages={m} lang="en" />)
  const distance = screen.getByLabelText(m.distance)
  const diagonal = screen.getByLabelText(m.diagonal)
  const unit = screen.getByLabelText(m.unit)
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  change(unit, "ft")
  expect(screen.getByText("6.49 – 8.81 ft")).toBeTruthy()
  expect(distance).toHaveProperty("value", "8.2021")
  fireEvent.click(screen.getByText("55″"))
  change(unit, "m")
  expect(distance).toHaveProperty("value", "2.5")
  change(unit, "ft")
  change(distance, "8")
  fireEvent.click(screen.getByText("75″"))
  expect(diagonal).toHaveProperty("value", "75")
  change(unit, "m")
  expect(distance).toHaveProperty("value", "2.4384")
  change(unit, "ft")
  expect(distance).toHaveProperty("value", "8")
  change(distance, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(
    distance
      .getAttribute("aria-describedby")
      ?.split(" ")
      .map((id) => document.getElementById(id)?.textContent)
  ).toEqual(["ft", m.positive])
  expect(screen.queryByText(m.angle)).toBeNull()
  expect(screen.getByText(m.seating)).toBeTruthy()
  change(distance, "")
  expect(screen.queryByRole("alert")).toBeNull()
  change(distance, "0.001")
  change(diagonal, "")
  expect(screen.getByText(m.size)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("32.1°")).toBeTruthy()
})
