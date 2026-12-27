import { afterEach, test, expect } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { readCalendar } from "@workspace/icalendar"
import { toISODate } from "@workspace/calendar-date"
import { readCsvRows } from "@workspace/record-csv"
import {
  calculate,
  calendar,
  csv,
  example,
  initial,
  type Input,
} from "./paydays"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
function plan(change: Partial<Input> = {}) {
  return calculate({ ...example, ...change }).plan!
}

test("projects an alternating Friday cycle in both directions from any regular payday", () => {
  const result = plan()
  expect(result.payments).toHaveLength(27)
  expect(result.extra).toEqual([0, 6, 11])
  expect(result.months[0]!.map((p) => toISODate(p.date))).toEqual([
    "2027-01-01",
    "2027-01-15",
    "2027-01-29",
  ])
  for (const anchor of ["2026-12-18", "2028-01-14"])
    expect(plan({ anchor })).toEqual(result)
  expect(plan({ anchor: "2027-01-08" }).payments).toHaveLength(26)
})

test("preserves weekly spacing across leap days and daylight saving changes", () => {
  const result = plan({
    year: "２０２４",
    frequency: "weekly",
    anchor: "2024-02-29",
  })
  expect(result.months[1]!.map((p) => toISODate(p.date))).toEqual([
    "2024-02-01",
    "2024-02-08",
    "2024-02-15",
    "2024-02-22",
    "2024-02-29",
  ])
  expect(result.payments.every((p) => p.date.getUTCDay() === 4)).toBe(true)
  expect(plan({ frequency: "weekly" }).payments).toHaveLength(53)
})

test("adjusts before grouping and brings an adjacent year's payments into view", () => {
  const early = plan({
    year: "2021",
    frequency: "monthly",
    day: 1,
    weekend: "before",
  })
  expect(early.payments).toHaveLength(13)
  expect(early.extra).toContain(11)
  expect(early.months[11]!.map((p) => toISODate(p.date))).toEqual([
    "2021-12-01",
    "2021-12-31",
  ])
  const late = plan({
    year: "2024",
    frequency: "monthly",
    day: 31,
    weekend: "after",
  })
  expect(toISODate(late.payments[0]!.scheduled)).toBe("2023-12-31")
  expect(toISODate(late.payments[0]!.date)).toBe("2024-01-01")
  const weekly = plan({
    year: "2022",
    frequency: "weekly",
    anchor: "2023-01-01",
    weekend: "before",
  })
  expect(toISODate(weekly.payments.at(-1)!.date)).toBe("2022-12-30")
  expect(
    weekly.payments.every(
      (p) => p.scheduled.getUTCDay() === 0 && p.date.getUTCDay() === 5
    )
  ).toBe(true)
})

test("clamps each short month independently and keeps coincident payments", () => {
  const result = plan({
    year: "٢٠٢٤",
    frequency: "twice",
    first: 30,
    second: 31,
  })
  expect(result.payments).toHaveLength(24)
  expect(result.payments.slice(2, 6).map((p) => toISODate(p.date))).toEqual([
    "2024-02-29",
    "2024-02-29",
    "2024-03-30",
    "2024-03-31",
  ])
  expect(
    plan({
      year: "2100",
      frequency: "monthly",
      day: 30,
    }).months[1]![0]!.date.getUTCDate()
  ).toBe(28)
})

test("validates the active schedule and clears results for incomplete dates", () => {
  expect(calculate({ ...initial, year: "2027" }).plan).toBeUndefined()
  expect(calculate({ ...example, anchor: "2026-02-29" }).errors.anchor).toBe(
    "dateError"
  )
  expect(calculate({ ...example, year: "9999" }).errors.year).toBe("yearError")
  expect(
    calculate({ ...example, frequency: "twice", first: 20, second: 10 }).errors
      .second
  ).toBe("orderError")
  expect(
    plan({ frequency: "monthly", anchor: "invalid" }).payments
  ).toHaveLength(12)
})

test("exports scheduled and adjusted dates and individual all-day events", async () => {
  const { payments } = plan({
    year: "2022",
    frequency: "twice",
    first: 1,
    second: 2,
    weekend: "before",
  })
  const rows = readCsvRows(csv(payments, m))
  expect(rows[0]).toEqual([m.scheduled, m.payday])
  expect(rows.at(-1)).toEqual(["2023-01-01", "2022-12-30"])
  const data = await calendar(payments, m)
  expect(data.match(/^TRANSP:TRANSPARENT$/gm)).toHaveLength(payments.length)
  const events = readCalendar(data)
  expect(events.map((e) => e.start?.value)).toEqual(
    rows.slice(1).map((row) => row[1])
  )
  expect(new Set(events.map((e) => e.uid)).size).toBe(payments.length)
  expect(events.at(-1)?.description).toContain("2023-01-01")
})

test("changes frequencies, recovers from invalid dates and resets the calendar", () => {
  render(<Calculator lang="en" messages={m} />)
  function change(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  }
  expect(screen.getByText(m.prompt)).toBeDefined()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("27")).toBeDefined()
  change(m.frequency, "twice")
  expect(screen.getByText("24", { selector: "p" })).toBeDefined()
  change(m.second, "15")
  expect(screen.getByRole("alert").textContent).toBe(m.orderError)
  expect(screen.queryByText(m.csv)).toBeNull()
  change(m.first, "1")
  expect(screen.getByText(m.ics)).toBeDefined()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByText(m.prompt)).toBeDefined()
})

test("keeps month end separate from the first of two monthly paydays", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.frequency, "monthly")
  expect(screen.getByLabelText<HTMLSelectElement>(m.day).value).toBe("31")
  change(m.frequency, "twice")
  const first = screen.getByLabelText<HTMLSelectElement>(m.first)
  expect(first.value).toBe("15")
  expect(first.querySelector('option[value="31"]')).toBeNull()
  change(m.first, "10")
  change(m.frequency, "monthly")
  expect(screen.getByLabelText<HTMLSelectElement>(m.day).value).toBe("31")
  change(m.frequency, "twice")
  expect(screen.getByLabelText<HTMLSelectElement>(m.first).value).toBe("10")
})

test("distinguishes an incomplete native date from an untouched payday on blur", () => {
  render(<Calculator lang="en" messages={m} />)
  const date = screen.getByLabelText<HTMLInputElement>(m.anchor)
  fireEvent.blur(date)
  expect(screen.queryByRole("alert")).toBeNull()
  Object.defineProperty(date, "validity", { value: { badInput: true } })
  fireEvent.blur(date)
  expect(screen.getByRole("alert").textContent).toBe(m.dateError)
  expect(date.getAttribute("aria-invalid")).toBe("true")
  expect(screen.queryByText(m.prompt)).toBeNull()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByRole("table")).toBeDefined()
})
