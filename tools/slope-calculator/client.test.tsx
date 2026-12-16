import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { coordinate, solve } from "./core/slope"

afterEach(cleanup)
const calculate = (...values: string[]) =>
  solve(values.map((value) => coordinate(value, "en")))

test("keeps fractional slopes exact when reversing direction", () => {
  expect(calculate("7", "6", "1", "2")).toMatchObject({
    slope: "2/3",
    rise: "-4",
    run: "-6",
    equation: "y = (2/3)x + 4/3",
  })
  expect(calculate("-1", "0", "1", "-1")).toMatchObject({
    equation: "y = -(1/2)x - 1/2",
  })
  expect(calculate("0", "0", "-1/3", "1/3")).toMatchObject({
    equation: "y = -x",
  })
  expect(calculate("0", "0", ".1", ".3")).toMatchObject({ equation: "y = 3x" })
  expect(coordinate("−0,5", "de")).toEqual({ numerator: -1n, denominator: 2n })
})

test("distinguishes vertical, horizontal and coincident points", () => {
  expect(calculate("1/2", "1", "0.5", "6")).toMatchObject({
    equation: "x = 1/2",
    slope: null,
  })
  expect(calculate("1", "-2", "0", "-2")).toMatchObject({
    equation: "y = -2",
    slope: "0",
  })
  expect(calculate("0", "0", "0", "0")).toBe("same")
  expect(
    calculate("9007199254740992", "1", "9007199254740993", "2")
  ).toMatchObject({
    equation: "y = x - 9007199254740991",
    plot: { a: 68, b: -68 },
  })
  for (let i = 0; i < 4; i++)
    expect(
      calculate(
        ...["1", "2", "3", "4"].map((v, j) => (j === i ? "9".repeat(41) : v))
      )
    ).toBeNull()
})

test("clears, restores and corrects the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const first = screen.getAllByRole("textbox")[0]!
  const change = (value: string) =>
    fireEvent.change(first, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.clear)
  expect(document.activeElement).toBe(first)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("y = (2/3)x + 4/3")).toBeTruthy()
  change("")
  expect(first.hasAttribute("placeholder")).toBe(false)
  change("1/0")
  expect(first.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  expect(screen.queryByText(m.copy)).toBeNull()
  change("7")
  expect(screen.getByText(m.vertical)).toBeTruthy()
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "6" },
  })
  expect(screen.getByText(m.same)).toBeTruthy()
  change("7.5")
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "4" },
  })
  expect(screen.getByText("-4")).toBeTruthy()
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "6" },
  })
  change("8")
  expect(screen.getByText("y = 6")).toBeTruthy()
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "-6" },
  })
  expect(screen.getByText("-12")).toBeTruthy()
})

test("centers the axes on symmetric points and preserves the origin when reversed", () => {
  for (const values of [
    ["-1", "-1", "1", "1"],
    ["1", "1", "-1", "-1"],
  ]) {
    expect(calculate(...values)).toMatchObject({
      plot: { originX: expect.closeTo(0), originY: expect.closeTo(0) },
    })
  }
  for (const values of [
    ["0", "0", "3", "4"],
    ["3", "4", "0", "0"],
  ]) {
    expect(calculate(...values)).toMatchObject({
      plot: { originX: -51, originY: 68 },
    })
  }
})
