import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { advance, ready } from "./core/test-run"
import Test from "./client"
import m from "./messages/en.json"

beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const wait = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })
const page = <Test messages={m} language="en" />

test("counts the first click, includes exact second boundaries and excludes the deadline", () => {
  const initial = ready(5)
  expect(advance(initial, 0, "tick")).toBe(initial)
  let run = initial
  for (const t of [0, 1, 999.9, 1000, 1000, 3050, 4999.9, 5000, 5010])
    run = advance(run, t + 125, "click")
  expect(run).toMatchObject({
    phase: "done",
    counts: [3, 2, 0, 1, 1],
    best: { 5: 1.4 },
  })
  expect(advance(run, 5500, "tick")).toBe(run)
})
test("tracks best separately by length and retains it after an interruption", () => {
  render(page)
  click("1 s")
  click(m.start)
  click(m.active)
  expect(button("5 s").disabled).toBe(true)
  wait(1000)
  expect(screen.getByText("2 CPS")).toBeTruthy()
  click(m.done)
  click(m.retry)
  expect(document.activeElement).toBe(button(m.start))
  click(m.start)
  wait(1000)
  expect(screen.getByText("1 CPS")).toBeTruthy()
  expect(screen.getByText("2")).toBeTruthy()
  click("5 s")
  expect(screen.getByText("—")).toBeTruthy()
  click(m.start)
  fireEvent(window, new Event("blur"))
  expect(screen.getByText(m.lost)).toBeTruthy()
  click("1 s")
  expect(screen.getByText("2")).toBeTruthy()
})
test("accepts individual keyboard presses and ignores repeated keys and secondary clicks", () => {
  render(page)
  const pad = button(m.start)
  fireEvent.click(pad, { button: 2 })
  fireEvent.click(pad, { button: 1 })
  for (const key of ["Enter", " ", "a"]) {
    fireEvent.keyDown(pad, { key })
    fireEvent.keyDown(pad, { key, repeat: true })
  }
  fireEvent.click(pad)
  wait(1100)
  fireEvent.click(pad)
  wait(3900)
  expect(screen.getByText("0.8 CPS")).toBeTruthy()
  click("5 s")
  expect(screen.getAllByRole("listitem")).toHaveLength(5)
  click("30 s")
  click(m.start)
  wait(30000)
  expect(screen.getByText("0.03 CPS")).toBeTruthy()
  expect(screen.getAllByRole("listitem")).toHaveLength(30)
})
