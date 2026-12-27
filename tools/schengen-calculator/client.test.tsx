import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { toISODate } from "@workspace/calendar-date"
import { blank, calculate, example, type Input } from "./stays"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function stay(entry: string, exit: string, id = 0) {
  return { entry, exit, id }
}
function run(change: Partial<Input> = {}) {
  return calculate({ ...example, ...change }).result!
}

test("counts both borders and finds the earliest later 32-day alternative", () => {
  const r = run()
  expect(r.used).toBe(60)
  expect(r.duration).toBe(32)
  expect(r.maximum).toBe(30)
  expect(toISODate(r.last!)).toBe("2027-05-30")
  expect(toISODate(r.firstOver!)).toBe("2027-05-31")
  expect(toISODate(r.alternative!.start)).toBe("2027-05-31")
  expect(toISODate(r.alternative!.end)).toBe("2027-07-01")
  expect(run({ start: "2027-05-30", end: "2027-06-30" }).over).toBe(true)
  const later = run({ start: "2027-05-31", end: "2027-07-01" })
  expect(later.over).toBe(false)
  expect(later.maximum).toBe(90)
})

test("ninety days outside can permit a new 90-day stay even with many earlier days in the window", () => {
  const stays = [stay("2027-01-01", "2027-03-31")]
  const early = run({ start: "2027-06-29", end: "2027-06-29", stays })
  expect(early.used).toBe(90)
  expect(early.maximum).toBe(0)
  expect(early.last).toBeUndefined()
  expect(toISODate(early.alternative!.start)).toBe("2027-06-30")
  const later = run({ start: "2027-06-30", end: "", stays })
  expect(later.used).toBe(89)
  expect(later.maximum).toBe(90)
  expect(toISODate(later.last!)).toBe("2027-09-27")
})

test("handles leap day, a day trip, overlap, unsorted history and duplicates", () => {
  const result = run({
    start: "2028-03-01",
    end: "2028-03-01",
    stays: [
      stay("2028-02-29", "2028-02-29"),
      stay("2028-02-27", "2028-02-29", 1),
      stay("2028-02-26", "2028-02-28", 2),
      stay("2028-02-26", "2028-02-28", 3),
    ],
  })
  expect(result.duration).toBe(1)
  expect(result.used).toBe(4)
  expect(result.maximum).toBe(86)
})

test("warns when prior visits exceeded 90 in 180, even if they no longer count toward the plan", () => {
  const first = stay("2025-01-01", "2025-03-31")
  expect(run({ stays: [first] }).pastWarning).toBe(false)
  const r = run({ stays: [first, stay("2025-06-29", "2025-06-29", 1)] })
  expect(r.pastWarning).toBe(true)
  expect(r.used).toBe(0)
  expect(r.maximum).toBe(90)
  expect(
    run({ stays: [first, stay("2025-06-30", "2025-06-30", 1)] }).pastWarning
  ).toBe(false)
  expect(run({ stays: [stay("2010-01-01", "2027-04-30")] }).maximum).toBe(0)
})

test("does not suggest postponement when a continuous trip itself is too long", () => {
  const r = run({ start: "2028-01-01", end: "2028-03-31", stays: [] })
  expect(r.duration).toBe(91)
  expect(r.alternative).toBeUndefined()
  expect(toISODate(r.firstOver!)).toBe("2028-03-31")
})

test("hides calculations until missing, reversed and out-of-range dates are corrected", () => {
  expect(calculate(blank).result).toBeUndefined()
  expect(calculate({ ...example, end: null }).errors.end).toBe("dateError")
  expect(calculate({ ...example, start: "2013-10-17" }).errors.start).toBe(
    "startError"
  )
  expect(calculate({ ...example, end: "2027-04-30" }).errors.end).toBe(
    "orderError"
  )
  for (const [a, b, issue] of [
    ["2027-01-01", "", "pairError"],
    ["2027-03-02", "2027-03-01", "orderError"],
    ["2027-04-29", "2027-05-01", "pastError"],
  ] as const) {
    const r = calculate({ ...example, stays: [stay(a, b)] })
    expect(r.errors[0]).toBe(issue)
    expect(r.result).toBeUndefined()
  }
})

test("updates and copies the alternative, removes an incomplete visit and clears dates", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  expect(screen.getByText(m.over)).toBeDefined()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("May 31, 2027 – Jul 1, 2027")
  )
  click(m.add)
  await vi.waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText("Entry 2"))
  )
  fireEvent.change(screen.getByLabelText("Entry 2"), {
    target: { value: "2027-04-01" },
  })
  expect(screen.getByRole("status").textContent).toBe(m.pairError)
  expect(screen.queryByText(m.over)).toBeNull()
  click("Remove stay 2")
  fireEvent.change(screen.getByLabelText(m.end), {
    target: { value: "2027-05-30" },
  })
  expect(screen.getByText(m.fits)).toBeDefined()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  expect(screen.getByLabelText<HTMLInputElement>(m.start).value).toBe("")
})
