import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import BowlingScoreCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  sessionStorage.clear()
})
const button = (name: string) => screen.getByRole("button", { name })
function roll(n: number) {
  fireEvent.click(
    within(screen.getByRole("group", { name: m.pins })).getAllByRole("button")[
      n
    ]!
  )
}
it("undoes a roll, restores after a reset, and copies the saved game", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const first = render(<BowlingScoreCalculator messages={m} />)
  roll(10)
  roll(7)
  expect(document.activeElement).toBe(button("3 · Spare"))
  expect(button("4").hasAttribute("disabled")).toBe(true)
  roll(3)
  fireEvent.click(button(m.undo))
  roll(2)
  fireEvent.click(button(m.reset))
  fireEvent.click(button(m.restore))
  first.unmount()
  render(<BowlingScoreCalculator messages={m} />)
  expect(screen.getByText("Frame 3 · Ball 1")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1\tX\t19\n2\t7 2\t28")
  )
})
it("recognizes a miss then a spare, and ends after the last bonus ball", () => {
  sessionStorage.setItem(
    "tools:bowling-score-calculator",
    JSON.stringify(Array(18).fill(0))
  )
  render(<BowlingScoreCalculator messages={m} />)
  roll(0)
  expect(button("10 · Spare")).toBeTruthy()
  roll(10)
  expect(button("10 · Strike")).toBeTruthy()
  roll(10)
  expect(document.activeElement).toBe(button(m.undo))
  expect(screen.getByText(m.complete)).toBeTruthy()
  expect(screen.getByRole("status").textContent).toContain("20")
  fireEvent.click(button(m.undo))
  expect(screen.getByText("Frame 10 · Ball 3")).toBeTruthy()
})
it("keeps playing if tab storage is unavailable", () => {
  vi.stubGlobal("sessionStorage", undefined)
  render(<BowlingScoreCalculator messages={m} />)
  fireEvent.click(button("10 · Strike"), { detail: 1 })
  expect(screen.getByRole("alert").textContent).toBe(m.noStorage)
  expect(screen.getByText("Frame 2 · Ball 1")).toBeTruthy()
})
