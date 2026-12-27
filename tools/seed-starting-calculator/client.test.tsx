import { afterEach, test, expect, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { readCalendar } from "@workspace/icalendar"
import { toISODate } from "@workspace/calendar-date"
import { calculate, initial, calendar, type Input } from "./schedule"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(values: Partial<Input> = {}, lang = "en") {
  return calculate({ ...initial, date: "2028-05-15", ...values }, lang)
}
test("works backward from transplant and includes hardening in the lead time", () => {
  const events = run().events
  expect(events?.map((e) => toISODate(e.date))).toEqual([
    "2028-03-20",
    "2028-04-03",
    "2028-05-08",
    "2028-05-15",
  ])
  expect(run({ date: "2028-05-01", timing: "after" }).events).toEqual(events)
  expect(run({ date: "2028-05-29", timing: "before" }).events).toEqual(events)
  expect(run({ offset: "bad" }).events).toEqual(events)
})
test("counts leap days and crosses years without changing calendar dates", () => {
  const leap = run({ date: "2028-03-07", min: "1", max: "", days: "0" }).events
  expect(leap?.map((e) => [e.label, toISODate(e.date)])).toEqual([
    ["sow", "2028-02-29"],
    ["plant", "2028-03-07"],
  ])
  expect(run({ date: "2027-01-10" }).events?.[0]?.date.toISOString()).toBe(
    "2026-11-15T00:00:00.000Z"
  )
})
test("rejects invalid dates, reversed windows and hardening before sowing", () => {
  expect(run({ date: "2027-02-29" }).errors.date).toBe("dateError")
  expect(run({ date: "0001-01-01" }).errors.date).toBe("dateError")
  expect(run({ date: "1000-01-12" }).errors.date).toBe("dateError")
  expect(run({ date: "1000-03-01" }).events).toHaveLength(4)
  expect(run({ date: "9999-12-31", timing: "after" }).errors.date).toBe(
    "dateError"
  )
  expect(run({ min: "9", max: "8" }).errors.max).toBe("order")
  expect(run({ days: "42" }).errors.days).toBe("tooLong")
  expect(
    run({ min: "0", max: "53", days: "2.5", offset: "-1", timing: "after" })
      .errors
  ).toEqual({
    min: "weekError",
    max: "weekError",
    days: "dayError",
    offset: "dayError",
  })
  expect(run({ min: "" }).events).toBeUndefined()
})
test("accepts local digits and collapses equal endpoints", () => {
  for (const [lang, min] of [
    ["ar", "٨"],
    ["ja", "８"],
    ["hi", "८"],
    ["th", "๘"],
  ] as const)
    expect(run({ min }, lang).events?.map((e) => e.label)).toEqual([
      "sow",
      "harden",
      "plant",
    ])
})
test("round-trips all-day calendar events with a multilingual variety label", async () => {
  const source = run().events!
  const name = "Basil, sweet; 罗勒"
  const data = await calendar(source, m, name)
  const events = readCalendar(data)
  expect(events.map((e) => e.start?.value)).toEqual(
    source.map((e) => toISODate(e.date))
  )
  expect(events.map((e) => e.title)).toEqual(
    source.map((e) => name + " · " + m[e.label])
  )
  expect(new Set(events.map((e) => e.uid)).size).toBe(4)
})
test("updates dates, copies a labeled schedule and hides stale downloads", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.example)
  fill(m.date, "2028-05-01")
  fill(m.crop, "Tomato")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Tomato\nEarliest indoor sowing date: March 20, 2028"
    )
  )
  fill(m.max, "4")
  expect(screen.getByText(m.order)).toBeDefined()
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
})
test("translates a frost-relative packet range to transplant weeks", () => {
  const a = run({
    date: "2028-05-01",
    timing: "after",
    offset: "14",
    min: "8",
    max: "10",
  })
  const b = run({ date: "2028-05-01" })
  expect(a.events?.slice(0, 2)).toEqual(b.events?.slice(0, 2))
  expect(a.events?.at(-1)?.date.toISOString()).toBe("2028-05-15T00:00:00.000Z")
})
