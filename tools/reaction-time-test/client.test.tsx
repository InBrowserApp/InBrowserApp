import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import ReactionTimeTest from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})
function setup() {
  vi.useFakeTimers()
  vi.spyOn(Math, "random").mockReturnValue(0.5)
  render(<ReactionTimeTest language="en" messages={m} />)
  return screen.getByRole("button", { name: new RegExp(m.start) })
}
function advance(ms: number) {
  act(() => vi.advanceTimersByTime(ms))
}
function down(panel: HTMLElement, delay = 0) {
  const event = new PointerEvent("pointerdown", {
    bubbles: true,
    button: 0,
    isPrimary: true,
  })
  Object.defineProperty(event, "timeStamp", {
    value: performance.now() + delay,
  })
  fireEvent(panel, event)
}
function pointer(panel: HTMLElement, delay = 0) {
  down(panel, delay)
  fireEvent.click(panel, { detail: 1 })
}

test("uses press timestamps and calculates the median and best of five valid trials", () => {
  const panel = setup()
  for (const delay of [245, 210, 380, 235, 220]) {
    pointer(panel)
    advance(2999)
    expect(panel.textContent).toContain(m.wait)
    advance(1)
    expect(panel.textContent).toContain(m.go)
    pointer(panel, delay)
    expect(panel.textContent).toContain(delay + " ms")
  }
  const totals = screen.getByRole("status")
  expect(totals.textContent).toBe("Median235 msFastest210 ms")
  down(panel)
  fireEvent.pointerCancel(panel)
  expect(screen.getByRole("status")).toBe(totals)
  expect(panel.textContent).toContain(m.again)
  pointer(panel)
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByText("0 / 5")).toBeTruthy()
})
test("discards early and queued presses and ignores secondary pointers and held keys", () => {
  const panel = setup()
  fireEvent.pointerDown(panel, { button: 2, isPrimary: true })
  fireEvent.pointerDown(panel, { button: 0, isPrimary: false })
  fireEvent.keyDown(panel, { key: "a" })
  expect(panel.textContent).toContain(m.start)
  fireEvent.keyDown(panel, { key: " " })
  fireEvent.keyDown(panel, { key: " ", repeat: true })
  expect(panel.textContent).toContain(m.wait)
  pointer(panel)
  advance(5000)
  expect(panel.textContent).toContain(m.early)
  fireEvent.keyDown(panel, { key: "Enter" })
  advance(3000)
  pointer(panel, -1)
  expect(panel.textContent).toContain(m.early)
  expect(screen.getByText("0 / 5")).toBeTruthy()
})
test("interrupts a trial on focus loss, keeps previous scores and cancels on reset", () => {
  const panel = setup()
  fireEvent.click(panel, { detail: 0 })
  advance(3000)
  pointer(panel, 225)
  fireEvent.blur(panel)
  expect(panel.textContent).toContain(m.next)
  pointer(panel)
  fireEvent(window, new Event("blur"))
  advance(4000)
  expect(panel.textContent).toContain(m.paused)
  pointer(panel)
  advance(3000)
  fireEvent(document, new Event("visibilitychange"))
  expect(panel.textContent).toContain(m.paused)
  pointer(panel)
  fireEvent.blur(panel)
  expect(panel.textContent).toContain(m.paused)
  expect(screen.getByRole("list").textContent).toContain("225 ms")
  pointer(panel)
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  advance(5000)
  expect(panel.textContent).toContain(m.start)
  expect(screen.getByRole("list").textContent).not.toContain("225 ms")
})

test("ignores swipes and times a confirmed tap from its original press", () => {
  const panel = setup()
  pointer(panel)
  advance(2900)
  down(panel)
  advance(200)
  fireEvent.click(panel, { detail: 1 })
  expect(panel.textContent).toContain(m.early)
  pointer(panel)
  advance(3000)
  down(panel)
  fireEvent.pointerCancel(panel)
  fireEvent.click(panel, { detail: 1 })
  expect(panel.textContent).toContain(m.go)
  advance(215)
  down(panel)
  advance(500)
  fireEvent.click(panel, { detail: 1 })
  expect(panel.textContent).toContain("215 ms")
})
