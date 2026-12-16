import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Clock from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const elapse = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

test("changes clocks with increment and resumes without a bonus", () => {
  vi.useFakeTimers({ toFake: ["performance", "setInterval", "clearInterval"] })
  render(<Clock messages={m} />)
  click("3+2")
  click(m.start)
  elapse(5000)
  click("White · 2:55 · Your turn · End turn")
  expect(button("White · 2:57")).toHaveProperty("disabled", true)
  elapse(1200)
  click(m.pause)
  elapse(10000)
  click(m.resume)
  elapse(800)
  click("Black · 2:58 · Your turn · End turn")
  expect(button("Black · 3:00")).toHaveProperty("disabled", true)
  click(m.pause)
  click(m.reset)
  expect(button(m.start)).toHaveProperty("disabled", false)
})

test("recovers from invalid settings and stops both players on expiry", () => {
  vi.useFakeTimers({ toFake: ["performance", "setInterval", "clearInterval"] })
  render(<Clock messages={m} />)
  fireEvent.change(screen.getByLabelText(m.minutes), {
    target: { value: "１８０" },
  })
  expect(button("White · 180:00")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.increment), {
    target: { value: "-1" },
  })
  expect(button(m.start)).toHaveProperty("disabled", true)
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click("1+0")
  click(m.start)
  elapse(60000)
  expect(button("White · 0:00 · Time is up")).toHaveProperty("disabled", true)
  expect(button("Black · 1:00")).toHaveProperty("disabled", true)
  expect(screen.getByRole("status").textContent).toContain(m.expired)
  click(m.reset)
  click(m.open)
  expect(screen.getByRole("dialog")).toHaveProperty("open", true)
  click(m.close)
})
