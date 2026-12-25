import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, test, expect } from "vitest"
import Gantt from "./client"
import m from "./messages/en.json"

beforeEach(() => {
  Object.defineProperty(SVGElement.prototype, "getComputedTextLength", {
    configurable: true,
    value: () => 100,
  })
})
afterEach(() => {
  cleanup()
  Reflect.deleteProperty(SVGElement.prototype, "getComputedTextLength")
})

test("builds a diagram and hides stale exports after edits", () => {
  render(<Gantt lang="en" messages={m} />)
  expect(screen.getByRole("img").querySelector("desc")?.textContent).toContain(
    "Development"
  )
  const data = screen.getByLabelText(m.data)
  fireEvent.change(data, { target: { value: "Text,2024-01-02,2024-01-01" } })
  expect(screen.getByRole("alert").textContent).toBe(
    m.reversed.replace("{row}", "1")
  )
  expect(screen.queryByRole("img")).toBeNull()
  expect(screen.queryByText(m.svg)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("img")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.title), {
    target: { value: "x".repeat(61) },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.titleError)
})
test("keeps whole-day tick labels apart in short schedules", () => {
  render(<Gantt lang="pt" messages={m} />)
  const data = screen.getByLabelText(m.data)
  for (let days = 1; days <= 31; days++) {
    fireEvent.change(data, {
      target: {
        value: "Teste,2026-03-01,2026-03-" + String(days).padStart(2, "0"),
      },
    })
    const ticks = Array.from(
      screen
        .getByRole("img")
        .querySelectorAll('text[y="47"][text-anchor="middle"]'),
      (n) => Number(n.getAttribute("x"))
    ).sort((a, b) => a - b)
    expect(ticks.length).toBeGreaterThan(1)
    for (let i = 1; i < ticks.length; i++)
      expect(ticks[i]! - ticks[i - 1]!).toBeGreaterThanOrEqual(78)
  }
})
