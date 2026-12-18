import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { test, afterEach, expect } from "vitest"
import Calculator from "./client"
import { divide, parse } from "./core/division"
import m from "./messages/en.json"
afterEach(cleanup)
test("normalizes decimal digits and rejects signs, groups and excessive length", () => {
  for (const value of ["００８３５", " ٨٣٥ ", "۸۳۵", "८३५", "๘๓๕"])
    expect(parse(value)).toBe(835)
  for (const value of [
    "1e5",
    "-22",
    "+4",
    "1,024",
    "4.2",
    "1 200",
    "1000000000000",
  ])
    expect(parse(value)).toBe("invalid")
  expect(parse(" ")).toBeNull()
})
test("keeps internal and final zeroes while skipping only the initial short prefix", () => {
  expect(divide(12042, 12)).toEqual({
    dividend: 12042,
    divisor: 12,
    quotient: "1003",
    remainder: 6,
    steps: [
      { part: 12, digit: 1, product: 12, down: "2", remainder: 0 },
      { part: 0, digit: 0, product: 0, down: "0", remainder: 0 },
      { part: 4, digit: 0, product: 0, down: "4", remainder: 4 },
      { part: 42, digit: 3, product: 36, down: "2", remainder: 6 },
    ],
  })
  expect(divide(8400, 4).quotient).toBe("2100")
  expect(divide(17, 315)).toMatchObject({
    quotient: "0",
    remainder: 17,
    steps: [{ part: 17, digit: 0 }],
  })
  expect(divide(0, 13)).toMatchObject({ quotient: "0", remainder: 0 })
})
test("matches integer division on boundary values", () => {
  for (const a of [0, 1, 17, 100, 100300000098, 999999999999]) {
    for (const b of [1, 2, 9, 13, 100, 123456789012, 999999999999]) {
      const result = divide(a, b)
      expect(BigInt(result.quotient)).toBe(BigInt(a) / BigInt(b))
      expect(BigInt(result.remainder)).toBe(BigInt(a) % BigInt(b))
    }
  }
})
test("explains steps, clears the work and associates each error with its input", () => {
  render(<Calculator messages={m} />)
  const a = screen.getByLabelText(m.dividend)
  const b = screen.getByLabelText(m.divisor)
  expect(screen.getByText("4 × 208 + 3 = 835")).toBeTruthy()
  expect(screen.getAllByRole("listitem")).toHaveLength(3)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(a)
  expect(screen.queryByRole("list")).toBeNull()
  expect(a.hasAttribute("placeholder")).toBe(false)
  fireEvent.change(a, { target: { value: "  " } })
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(b, { target: { value: "٠٠" } })
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  expect(b.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id)
  expect(screen.queryByRole("list")).toBeNull()
  fireEvent.change(a, { target: { value: "1,000" } })
  expect(a.getAttribute("aria-describedby")).toBe(
    screen.getByText(m.invalid).id
  )
  fireEvent.change(b, { target: { value: "7" } })
  fireEvent.change(a, { target: { value: "3" } })
  expect(screen.getByText("7 × 0 + 3 = 3")).toBeTruthy()
})
