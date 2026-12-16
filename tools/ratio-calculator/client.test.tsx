import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate, parseTerm } from "./core/ratio"

afterEach(cleanup)

const solve = (...input: string[]) =>
  calculate(input.map((text) => parseTerm(text, "en")))

test("solves each position using exact cross products", () => {
  const values = ["3", "8", "9/2", "12"]
  for (const [index, value] of values.entries()) {
    expect(
      solve(...values.map((v, i) => (i === index ? "" : v)))
    ).toMatchObject({ letter: "ABCD"[index], value })
  }
  expect(solve("1/3", "2", "1/2", "")?.value).toBe("3")
  expect(solve("9007199254740993", "2", "", "4")?.value).toBe(
    "18014398509481986"
  )
})

test("reduces either pair and compares without rounding", () => {
  expect(solve("1/2", "3/4", "", "")?.value).toBe("2:3")
  expect(solve("", "", "0.1", "0.3")?.value).toBe("1:3")
  expect(solve("1", "", "1", "")).toBeNull()
  expect(solve("3", "7", "6", "14")?.label).toBe("equal")
  expect(solve("3", "7", "6", "14.00000000000000001")?.label).toBe("unequal")
  expect(parseTerm("0,75", "de")).toEqual({ numerator: 3n, denominator: 4n })
  for (const v of ["0", "-3", "a", "1/0", "1".repeat(81)])
    expect(solve("1", "2", "3", v)).toBeNull()
})

test("tries the recipe, compares, recovers from an error and clears", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.example))
  expect(screen.getByText("C = 9/2")).toBeTruthy()
  expect(screen.getByText("C = 3 × 12 ÷ 8")).toBeTruthy()
  const c = screen.getByRole("textbox", { name: "Second ratio C" })
  const set = (value: string) => fireEvent.change(c, { target: { value } })
  set("0")
  expect(c.getAttribute("aria-describedby")).toBe(
    screen.getByText(m.invalid).id
  )
  expect(
    screen.getAllByRole("textbox")[0]?.getAttribute("aria-describedby")
  ).toBe(screen.getByText(m.hint).id)
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.queryByText(m.missing)).toBeNull()
  set("4.5")
  expect(screen.getByText("3:8 = 3:8")).toBeTruthy()
  set("5")
  expect(screen.getByText("3:8 ≠ 5:12")).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(screen.queryByText(m.unequal)).toBeNull()
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
})

test("groups and reduces fractional factors in the displayed expression", () => {
  expect(solve("1", "0.50", "", "3")).toMatchObject({
    value: "6",
    step: "C = 1 × 3 ÷ (1/2)",
  })
  expect(solve("2/4", "3", "", "0.75")).toMatchObject({
    value: "1/8",
    step: "C = (1/2) × (3/4) ÷ 3",
  })
})
