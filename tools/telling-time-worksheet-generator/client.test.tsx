import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import { clock, generate, intervals, type Interval } from "./core/clocks"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("covers all hours and balances minute marks at every level", () => {
  for (const k of Object.keys(intervals) as Interval[]) {
    const values = generate(k)
    expect(values).toHaveLength(12)
    expect(new Set(values.map((t) => Math.floor(t / 60))).size).toBe(12)
    const step = intervals[k]
    const marks = values.map((t) => t % 60)
    for (const t of values) {
      expect(t % step).toBe(0)
      expect(t).toBeGreaterThanOrEqual(0)
      expect(t).toBeLessThan(720)
      expect(marks.filter((n) => n === t % 60)).toHaveLength(
        Math.max(1, step / 5)
      )
    }
  }
})
test("moves the hour hand between the numbers", () => {
  expect(clock(0)).toEqual({ text: "12:00", hourAngle: 0, minuteAngle: 0 })
  expect(clock(285)).toEqual({
    text: "4:45",
    hourAngle: 142.5,
    minuteAngle: 270,
  })
  expect(clock(719)).toEqual({
    text: "11:59",
    hourAngle: 359.5,
    minuteAngle: 354,
  })
})
test("keeps assignments in sync across both modes and prints the student sheet first", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Generator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const page = document.querySelector(".telling-print")!
  const times = () =>
    [...container.querySelectorAll("strong")].map((n) => n.textContent)
  const faces = () =>
    [...container.querySelectorAll("svg[role=img]")].map((n) =>
      n.getAttribute("aria-label")
    )
  const initial = faces()
  expect(initial).toHaveLength(12)
  expect(times().every((t) => t === "")).toBe(true)
  expect(page.querySelectorAll("ol")).toHaveLength(1)
  click(m.key)
  const answers = times()
  expect(answers.map((t) => m.clock.replace("{time}", t))).toEqual(initial)
  fireEvent.change(screen.getByLabelText(m.mode), { target: { value: "draw" } })
  expect(times()).toEqual(answers)
  expect(faces()).toHaveLength(0)
  fireEvent.click(screen.getByLabelText(m.include))
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(page.getAttribute("data-size")).toBe("Letter")
  click(m.key)
  expect(faces()).toEqual(initial)
  expect(
    [...page.querySelectorAll("ol")].map(
      (n) => n.querySelectorAll("svg[role=img]").length
    )
  ).toEqual([0, 12])
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  fireEvent.change(screen.getByLabelText(m.step), { target: { value: "hour" } })
  expect(times().every((t) => t.endsWith(":00"))).toBe(true)
  click(m.shuffle)
  expect(screen.getByRole("status").textContent).toBe(m.changed)
})
