import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, initial, type Settings } from "./core/hours"
import Client from "./client"
import m from "./messages/en.json"

const example = {
  ...initial,
  start: "2026-03-06T15:30",
  end: "2026-03-09T11:00",
}
const count = (patch: Partial<Settings> = {}) =>
  calculate({ ...example, ...patch })
const add = (patch: Partial<Settings> = {}) => count({ ...patch, mode: "add" })
test("counts partial days across a weekend and skips duplicate closures once", () => {
  expect(count().total).toBe(210)
  expect(count({ holidays: "2026-03-09\n\n 2026-03-09 " }).total).toBe(90)
  expect(count({ days: [6, 0] }).total).toBe(960)
  expect(count({ start: example.end }).total).toBe(0)
})
test("adds a response window across closed days, breaks and holidays", () => {
  expect(add().deadline).toBe("2026-03-09T15:30")
  expect(add({ pause: true }).deadline).toBe("2026-03-09T16:30")
  expect(add({ pause: true, holidays: "2026-03-09" }).deadline).toBe(
    "2026-03-10T16:30"
  )
  expect(add({ hours: "٠", minutes: "०" }).deadline).toBe(example.start)
  expect(add({ hours: "１", minutes: "๓๐" }).deadline).toBe("2026-03-06T17:00")
})
test("uses half-open intervals and preserves a deadline exactly on a boundary", () => {
  const start = "2024-02-29T08:00"
  expect(add({ start, hours: "3", pause: true }).deadline).toBe(
    "2024-02-29T12:00"
  )
  expect(
    add({ start: "2024-02-29T12:10", pause: true, hours: "1" }).deadline
  ).toBe("2024-02-29T14:00")
  expect(
    add({ start: "2024-02-29T17:00", hours: "0", minutes: "1" }).deadline
  ).toBe("2024-03-01T09:01")
  expect(count({ start, end: "2024-02-29T12:15", pause: true }).total).toBe(180)
})
test("does not change wall time at a daylight saving transition", () => {
  expect(
    count({
      start: "2026-03-08T01:00",
      end: "2026-03-08T04:00",
      open: "00:00",
      days: [0],
    }).total
  ).toBe(180)
})
test("validates calendar, schedule, duration and maximum range", () => {
  expect(count({ start: "" }).error).toBe("invalid")
  expect(count({ end: "2026-02-29T10:00" }).error).toBe("invalid")
  expect(count({ open: "" }).error).toBe("invalid")
  expect(count({ end: "2025-03-12T12:00" }).error).toBe("order")
  expect(count({ days: [] }).error).toBe("work")
  expect(count({ close: "08:00" }).error).toBe("work")
  expect(count({ pause: true, to: "17:30" }).error).toBe("pause")
  expect(count({ holidays: "2026-04-31" }).error).toBe("holiday")
  expect(count({ end: "2040-01-01T10:00" }).error).toBe("limit")
  expect(add({ hours: "-1" }).error).toBe("duration")
  expect(add({ minutes: "60" }).error).toBe("duration")
  expect(add({ start: "9999-12-31T23:59" }).error).toBe("limit")
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("changes modes, edits the calendar, copies and resets", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText("40:00")
  fill(m.start, example.start)
  fill(m.end, example.end)
  screen.getByText("3:30")
  click("Friday")
  screen.getByText("2:00")
  click("Friday")
  fill(m.mode, "add")
  fireEvent.click(screen.getByRole("checkbox"))
  fill(m.holidays, "2026-03-09")
  screen.getByText(/Tuesday, March 10, 2026/)
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("4:30"))
  )
  fill(m.hours, "0.5")
  screen.getByRole("alert")
  click(m.reset)
  screen.getByText("40:00")
})
test("normalizes localized holidays and isolates copied timestamps for RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fill(m.start, example.start)
  fill(m.end, example.end)
  fill(m.holidays, "٢٠٢٦-٠٣-٠٩\n2026-03-09")
  screen.getByText((1).toLocaleString("ar") + ":" + (30).toLocaleString("ar"))
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u20662026-03-06 15:30\u2069")
    )
  )
  fill(m.holidays, "bad")
  expect(
    screen.getByLabelText(m.holidays).getAttribute("aria-describedby")
  ).toBe(screen.getByRole("alert").id)
  fill(m.holidays, "")
  fill(m.open, "19:00")
  screen.getByRole("alert")
  fill(m.open, "09:00")
  fireEvent.click(screen.getByRole("checkbox"))
  fill(m.from, "14:00")
  screen.getByRole("alert")
})
