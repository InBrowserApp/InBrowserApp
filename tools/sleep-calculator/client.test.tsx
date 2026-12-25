import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { schedule, defaults, time } from "./core/sleep"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("tracks midnight separately for bedtime, sleep onset and wake-up", () => {
  expect(schedule("bed", defaults)).toEqual({
    bed: -75,
    asleep: -60,
    wake: 420,
    duration: 480,
    inBed: 495,
    delay: 15,
  })
  expect(time(-75)).toBe("22:45")
  expect(
    schedule("wake", {
      ...defaults,
      bed: "23:40",
      hours: "7",
      minutes: "30",
      delay: "20",
    })
  ).toMatchObject({ asleep: 1440, wake: 1890 })
  expect(
    schedule("duration", {
      ...defaults,
      bed: "23:00",
      wake: "06:30",
      delay: "20",
    })
  ).toMatchObject({ duration: 430, inBed: 450 })
  expect(
    schedule("bed", { ...defaults, wake: "00:15", hours: "0", minutes: "10" })
  ).toMatchObject({ bed: -10, asleep: 5 })
})
test("supports naps and local digits without accepting fractional or incomplete goals", () => {
  expect(
    schedule("wake", {
      ...defaults,
      bed: "13:00",
      hours: "０",
      minutes: "२०",
      delay: "๕",
    })
  ).toMatchObject({ wake: 805 })
  expect(
    schedule("duration", {
      ...defaults,
      bed: "09:00",
      wake: "10:00",
      delay: "٠",
    })
  ).toMatchObject({ duration: 60 })
  for (const input of [
    { hours: "" },
    { minutes: "60" },
    { hours: "24" },
    { hours: "0", minutes: "0" },
    { minutes: "1.5" },
  ])
    expect(schedule("bed", { ...defaults, ...input }).error).toBe("goalError")
  for (const delay of ["181", "-1", "15¹", ""])
    expect(schedule("bed", { ...defaults, delay }).error).toBe("delayError")
  expect(schedule("bed", { ...defaults, wake: "24:00" }).error).toBe(
    "clockError"
  )
  expect(schedule("wake", { ...defaults, bed: "" }).error).toBe("clockError")
  expect(
    schedule("wake", { ...defaults, hours: "23", delay: "۶۰" }).error
  ).toBe("longError")
  expect(schedule("duration", { ...defaults, bed: "07:00" }).error).toBe(
    "shortError"
  )
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("keeps the same schedule when the user changes which value to calculate", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  screen.getByText("22:45 · Previous day")
  fill(m.wake, "05:30")
  click(m.wake)
  screen.getByDisplayValue("21:15")
  screen.getByText("05:30 · Next day")
  click(m.duration)
  fill(m.wake, "05:00")
  expect(screen.getByRole("status").textContent).toContain("7 hr 30 min")
  click(m.bed)
  screen.getByDisplayValue("30")
  fill(m.delay, "0")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("21:30 · Previous day")
  )
  click(m.reset)
  screen.getByText("22:45 · Previous day")
})
test("invalid intervals disable copy until corrected", () => {
  render(<Tool lang="en" messages={m} />)
  click(m.duration)
  fill(m.bed, "06:45")
  screen.getByText(m.shortError)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.bed)
  fill(m.minutes, "60")
  screen.getByText(m.goalError)
  fill(m.minutes, "0")
  fill(m.hours, "0")
  fill(m.minutes, "25")
  click(m.duration)
  expect(screen.getByRole("status").textContent).toContain("25 min")
})

test("retains localized inputs on a mode change and only flags the invalid field", () => {
  render(<Tool lang="en" messages={m} />)
  fill(m.hours, "０８")
  fill(m.minutes, "०५")
  click(m.bed)
  click(m.wake)
  screen.getByDisplayValue("０８")
  screen.getByDisplayValue("०५")
  fill(m.minutes, "60")
  expect(screen.getByLabelText(m.hours).getAttribute("aria-invalid")).toBe(
    "false"
  )
  expect(screen.getByLabelText(m.minutes).getAttribute("aria-invalid")).toBe(
    "true"
  )
})
