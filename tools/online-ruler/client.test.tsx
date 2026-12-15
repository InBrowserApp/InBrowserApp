import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import OnlineRuler from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  const disconnect = vi.fn()
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: ResizeObserverCallback) {}
      observe() {
        this.callback(
          [{ contentRect: { width: 480 } } as ResizeObserverEntry],
          this as unknown as ResizeObserver
        )
      }
      disconnect = disconnect
    }
  )
  const { container, unmount } = render(<OnlineRuler lang="en" messages={m} />)
  const move = (value: number) =>
    fireEvent.change(screen.getByRole("slider"), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const read = () => screen.getByRole("status").textContent
  const ticks = (index: number) =>
    Array.from(
      container
        .querySelectorAll("svg[height='136'] g path")
        [index]!.getAttribute("d")!
        .matchAll(/M([\d.]+)/g),
      (match) => Number(match[1])
    )
  return { move, click, read, ticks, disconnect, unmount }
}
test("places every metric and inch tick using CSS pixels until calibrated", () => {
  const { move, read, ticks, disconnect, unmount } = setup()
  expect(read()).toContain("25.4 mm")
  expect(ticks(0)[10]).toBeCloseTo(96 / 2.54)
  expect(ticks(1)[1]).toBe(6)
  expect(ticks(1)[16]).toBe(96)
  move(480)
  expect(read()).toContain("5 in")
  unmount()
  expect(disconnect).toHaveBeenCalled()
})
test("rejects tiny spans, lets users cancel, and adjusts one pixel at a time", () => {
  const { move, click, read } = setup()
  click(m.calibrate)
  move(107)
  expect(screen.getByRole("alert").textContent).toBe(m.short)
  expect(screen.getByRole("button", { name: m.apply })).toHaveProperty(
    "disabled",
    true
  )
  click(m.more)
  expect(read()).toBe("108 px")
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.cancel)
  expect(read()).toContain("25.4 mm")
  click(m.less)
  expect(read()).toContain("25.1 mm")
})
test("calibrates both scales from the same card edge and can restore the estimate", () => {
  const { move, click, read, ticks } = setup()
  click(m.calibrate)
  move(270)
  click(m.apply)
  expect(screen.getByText(m.calibrated)).toBeTruthy()
  expect(ticks(1)[16]).toBeCloseTo((270 * 25.4) / 53.98)
  expect(ticks(0)[1]).toBeCloseTo(270 / 53.98)
  move(135)
  expect(read()).toContain("2.7 cm")
  click(m.reset)
  expect(ticks(1)[16]).toBe(96)
})

test("rounds metric halfway values consistently without changing inches", () => {
  const { move, read } = setup()
  move(120)
  expect(read()).toContain("3.18 cm")
  expect(read()).toContain("31.8 mm")
  expect(read()).toContain("1.25 in")
})
