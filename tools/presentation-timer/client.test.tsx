import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { display, settings, initial } from "./core/clock"
import m from "./messages/en.json"
import Client from "./client"
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

test("accepts local digits and validates durations and warnings", () => {
  expect(
    settings({ minutes: "１８０", seconds: "٠", warning: "๐" })
  ).toMatchObject({ total: 10800, warning: 0, valid: true })
  expect(settings({ minutes: "०", seconds: "۱", warning: "0" }).valid).toBe(
    true
  )
  expect(
    settings({ ...initial, minutes: "181", seconds: "60" }).errors
  ).toEqual({ minutes: "minutesError", seconds: "secondsError" })
  expect(
    settings({ ...initial, minutes: "180", seconds: "1" }).errors.minutes
  ).toBe("durationError")
  expect(settings({ ...initial, minutes: "0" }).errors.minutes).toBe(
    "durationError"
  )
  for (const warning of ["", "600", "-1", "2.5", "3e1"])
    expect(settings({ ...initial, warning }).errors.warning).toBe(
      "warningError"
    )
})
test("shows exact warning, zero and overtime boundaries", () => {
  expect(display(600, 60, 539999)).toMatchObject({
    clock: "01:01",
    phase: "remaining",
  })
  expect(display(600, 60, 540000)).toEqual({
    clock: "01:00",
    phase: "wrap",
    fraction: 0.1,
  })
  expect(display(600, 0, 599999)).toMatchObject({
    clock: "00:01",
    phase: "remaining",
  })
  expect(display(600, 60, 600000)).toEqual({
    phase: "over",
    clock: "+00:00",
    fraction: 0,
  })
  expect(display(600, 60, 4215000).clock).toBe("+01:00:15")
  expect(display(10800, 0, 0).clock).toBe("03:00:00")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (key: string, value: string) =>
  fireEvent.change(screen.getByLabelText(key), { target: { value } })
const elapse = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })
test("pauses between ticks and keeps overtime until reset", () => {
  vi.useFakeTimers({ toFake: ["performance", "setInterval", "clearInterval"] })
  render(<Client lang="en" messages={m} />)
  click("5 min")
  const clock = screen.getByRole("timer")
  expect(clock.textContent).toBe("05:00")
  change(m.minutes, "")
  expect(screen.getByRole("alert").textContent).toBe(m.minutesError)
  expect(screen.getByRole("button", { name: m.start })).toHaveProperty(
    "disabled",
    true
  )
  change(m.minutes, "0")
  change(m.seconds, "3")
  expect(clock.textContent).toBe("00:03")
  expect(screen.getByRole("alert").textContent).toBe(m.warningError)
  expect(screen.queryByText(m.hint)).toBeNull()
  change(m.warning, "1")
  click(m.start)
  elapse(1750)
  click(m.pause)
  expect(screen.getByRole("status").textContent).toContain(m.paused)
  elapse(5000)
  expect(clock.textContent).toBe("00:02")
  click(m.resume)
  elapse(250)
  fireEvent(document, new Event("visibilitychange"))
  expect(clock.textContent).toBe("00:01")
  expect(screen.getByRole("status").textContent).toBe(m.wrap)
  elapse(2099)
  expect(clock.textContent).toBe("+00:01")
  click(m.reset)
  expect(clock.textContent).toBe("00:03")
  expect(screen.getByLabelText(m.seconds).closest("fieldset")!.disabled).toBe(
    false
  )
})
test("shares elapsed time between the page and fullscreen controls", () => {
  vi.useFakeTimers({ toFake: ["performance", "setInterval", "clearInterval"] })
  render(<Client lang="en" messages={m} />)
  click(m.fullscreen)
  const dialog = screen.getByRole("dialog")
  fireEvent.click(within(dialog).getByRole("button", { name: m.start }))
  elapse(2000)
  expect(within(dialog).getByRole("timer").textContent).toBe("09:58")
  fireEvent.click(within(dialog).getByRole("button", { name: m.exit }))
  expect(screen.getByRole("timer").textContent).toBe("09:58")
  click(m.pause)
})
