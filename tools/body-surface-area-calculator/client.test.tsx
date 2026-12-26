import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { blank, example } from "@workspace/body-measurements"
import { calculate } from "./core/bsa"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("keeps both formula names with their results and rounds only for display", () => {
  expect(calculate(example, "en").result).toEqual({
    Mosteller: "1.752",
    "Du Bois": "1.754",
  })
  expect(
    calculate({ ...blank, height: "180", weight: "80" }, "en").result
  ).toEqual({ Mosteller: "2.000", "Du Bois": "1.996" })
  expect(
    calculate({ ...blank, height: "160", weight: "90" }, "en").result
  ).toEqual({ Mosteller: "2.000", "Du Bois": "1.927" })
})

test("accepts mixed units and fractional inches and formats local decimals", () => {
  expect(
    calculate(
      {
        ...blank,
        heightUnit: "ft",
        height: "5",
        inches: "8.5",
        weightUnit: "lb",
        weight: "150",
      },
      "en"
    ).result
  ).toEqual({ Mosteller: "1.813", "Du Bois": "1.818" })
  expect(
    calculate({ ...blank, heightUnit: "ft", height: "5", weight: "60" }, "en")
      .result
  ).toEqual({ Mosteller: "1.594", "Du Bois": "1.566" })
  expect(
    calculate({ ...example, heightUnit: "m", height: "1,70" }, "fr").result
  ).toEqual({ Mosteller: "1,752", "Du Bois": "1,754" })
})

test("requires complete measurements in the supported range", () => {
  for (const height of ["", "abc", "0", "49.9", "301"])
    expect(calculate({ ...example, height }, "en").result).toBeUndefined()
  for (const weight of ["", "-1", "9.9", "701"])
    expect(calculate({ ...example, weight }, "en").result).toBeUndefined()
})

test("preserves estimates across unit changes and removes stale results on errors or clear", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(copy().disabled).toBe(false)
  edit(screen.getByLabelText(m.heightUnit), "ft")
  edit(screen.getByLabelText(m.weightUnit), "lb")
  screen.getByText("1.752")
  screen.getByText("1.754")
  const inches = screen.getByRole("textbox", { name: /Inches/ })
  edit(inches, "12")
  screen.getByText(m.inchesError)
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByText("1.752")).toBeNull()
  expect(copy().disabled).toBe(true)
  edit(inches, "8")
  expect(copy().disabled).toBe(false)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.empty)
  expect(copy().disabled).toBe(true)
})
