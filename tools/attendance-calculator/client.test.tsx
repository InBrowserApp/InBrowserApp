import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate } from "./core/attendance"
import m from "./messages/en.json"

afterEach(cleanup)
const base = { total: "25", attended: "18", target: "75", remaining: "" }
function check(changes: Partial<typeof base>, lang = "en") {
  return calculate({ ...base, ...changes }, lang).result
}
test("distinguishes consecutive attendance from the end-of-course requirement", () => {
  expect(check({ remaining: "7" })).toMatchObject({
    current: 0.72,
    next: { label: "needed", count: 3 },
    end: { minimum: 6, best: 25 / 32 },
  })
  expect(check({ total: "22" })?.next).toEqual({ label: "allowed", count: 2 })
  expect(check({ total: "22", remaining: "1" })?.next?.count).toBe(1)
  expect(check({ total: "24" })?.next?.count).toBe(0)
  expect(check({ attended: "0" })?.next?.count).toBe(75)
  expect(check({ target: "100" })?.next).toBeNull()
  expect(check({ attended: "25", target: "100" })?.next?.count).toBe(0)
})
test("accepts localized percentages and preserves exact thresholds", () => {
  for (const lang of ["tr", "ar", "de"]) {
    const target = (0.72).toLocaleString(lang, { style: "percent" })
    expect(check({ target }, lang)?.next).toEqual({
      label: "allowed",
      count: 0,
    })
  }
  expect(
    check({ total: "๒๕", attended: "๑๘", target: "๗๒.๕%" }, "th")?.next?.count
  ).toBe(1)
  expect(check({ target: "７２％" })?.next?.count).toBe(0)
  expect(check({ target: "72,01" }, "de")?.next?.count).toBe(1)
  expect(
    check({ total: "٣", attended: "٢", target: "٦٦٫٦٧" }, "ar")?.next?.count
  ).toBe(1)
  expect(
    check({ total: "1000000", attended: "0", target: "99.99" })?.next?.count
  ).toBe(9999000000)
})
test("rejects invalid counts, grouping, exponents and out-of-range percentages", () => {
  for (const total of ["", "0", "1.5", "1000001", "1e2", "1,000", "-2"])
    expect(check({ total })).toBeUndefined()
  for (const target of ["", "0", "100.01", "75.001", "x"])
    expect(check({ target })).toBeUndefined()
  expect(check({ remaining: "-1" })).toBeUndefined()
  expect(check({ attended: "26" })).toBeUndefined()
  expect(check({ attended: "" })).toBeUndefined()
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("recalculates as the schedule changes and clears stale advice", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("72%")
  change(m.remaining, "7")
  screen.getByText("6 / 7")
  change(m.remaining, "2")
  screen.getByText(m.shortfall)
  screen.getByText("74.07%")
  change(m.remaining, "0")
  change(m.total, "22")
  screen.getByText(m.allowed)
  expect(screen.queryByText("0 / 0")).toBeNull()
  change(m.remaining, "")
  change(m.target, "100")
  screen.getByText(m.impossible)
  change(m.attended, "")
  screen.getByText(m.empty)
  change(m.attended, "99")
  screen.getByText(m.attendedError)
  expect(screen.queryByText(m.impossible)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("72%")
})
test("does not display a rounded passing percentage just below the cutoff", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "100000")
  change(m.attended, "74999")
  screen.getByText("74.999%")
  screen.getByText(m.needed)
})
test("keeps exact half-step percentages below the threshold for both projections", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "799")
  change(m.attended, "480")
  change(m.target, "60.13")
  change(m.remaining, "1")
  screen.getByText(m.shortfall)
  screen.getByText("60.125%")
  change(m.remaining, "")
  change(m.total, "800")
  change(m.attended, "481")
  screen.getByText("60.125%")
  screen.getByText(m.needed)
})

test("does not round a nonzero attendance or absence count away", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "20000")
  change(m.attended, "19999")
  screen.getByText("99.995%")
  change(m.remaining, "5000")
  screen.getByText("99.996%")
  change(m.total, "1000000")
  change(m.attended, "1")
  screen.getByText("0.0001%")
})

test("uses only the extra precision needed to distinguish a near miss", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "3")
  change(m.attended, "2")
  change(m.target, "66.67")
  screen.getByText("66.667%")
  screen.getByText(m.needed)
  change(m.attended, "3")
  screen.getByText("100%")
  change(m.attended, "0")
  screen.getByText("0%")
})

test("shows the margin above a target when it permits another absence", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "1000000")
  change(m.attended, "750001")
  screen.getByText("75.0001%")
  screen.getByText(m.allowed)
  screen.getByText("1")
})

test("distinguishes a final shortfall at the largest schedule size", () => {
  render(<Client lang="en" messages={m} />)
  change(m.total, "999999")
  change(m.attended, "999799")
  change(m.target, "99.99")
  change(m.remaining, "1000000")
  screen.getByText(m.shortfall)
  screen.getByText("99.989999995%")
})
