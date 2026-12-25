import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { grade } from "./grade"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calculate(total: string, missed: string, threshold = "", lang = "en") {
  return grade({ total, missed, threshold }, lang)
}
test("maps every possible count of missed questions to a score", () => {
  const g = calculate("20", "3")
  expect(g.rows).toHaveLength(21)
  expect(g.rows?.[0]?.score).toBe("100%")
  expect(g.rows?.[20]?.score).toBe("0%")
  expect(g.selected).toEqual({
    correct: 17,
    missed: 3,
    score: "85%",
    passed: undefined,
  })
})
test("compares unrounded fractions with the passing threshold", () => {
  expect(calculate("3", "1", "66.67").selected).toMatchObject({
    score: "66.67%",
    passed: false,
  })
  expect(calculate("3", "1", "66,66", "de").selected?.passed).toBe(true)
  expect(calculate("23", "6", "70")).toMatchObject({
    minimum: 17,
    maximum: 6,
    selected: { passed: true },
  })
  expect(calculate("100", "71", "29").minimum).toBe(29)
  expect(calculate("10", "10", "0").selected?.passed).toBe(true)
  expect(calculate("10", "1", "100").selected?.passed).toBe(false)
})
test("accepts localized digits and rejects invalid values", () => {
  expect(calculate("٢٠", "٣", "٨٥", "ar").selected?.passed).toBe(true)
  expect(calculate("1001", "0").rows).toBeUndefined()
  expect(calculate("0", "0").errors.total).toBe(true)
  expect(calculate("1.5", "-1", "100.01").errors).toEqual({
    total: true,
    missed: true,
    threshold: true,
  })
  expect(calculate("5", "6", "0.123").errors).toMatchObject({
    missed: true,
    threshold: true,
  })
  expect(calculate("3", "").selected).toBeUndefined()
})
test("recovers via the chart and prints all scores without screen controls", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Calculator messages={m} lang="en" />)
  const missed = screen.getByLabelText(m.missed)
  fireEvent.change(missed, { target: { value: "21" } })
  expect(screen.getByRole("alert").textContent).toBe(m.missedError)
  fireEvent.click(screen.getByRole("radio", { name: m.missed + " 5" }))
  expect(screen.getByRole("status").textContent).toContain("75%")
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.change(screen.getByLabelText(m.threshold), {
    target: { value: "80" },
  })
  expect(screen.getByRole("status").textContent).toContain(m.fail)
  fireEvent.click(screen.getByText(m.print))
  expect(print).toHaveBeenCalledOnce()
  expect(document.querySelectorAll(".test-grade-sheet tbody tr")).toHaveLength(
    21
  )
  expect(document.querySelector(".test-grade-sheet input")).toBeNull()
})
