import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import WorkoutLog from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const portal = () => document.querySelector(".workout-log-print")
it("keeps the one-session preview and print sheet in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<WorkoutLog messages={m} />)
  expect(portal()?.getAttribute("data-size")).toBe("A4")
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  change(m.paper, "Letter")
  change(m.unit, "lb")
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.names))
  expect(portal()?.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [view.container, portal()!]) {
    expect(sheet.textContent).toContain("Weight (lb) × reps")
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(10)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(50)
    expect(sheet.querySelector("tbody th")?.textContent).toBe("Squat")
    expect(sheet.querySelector("thead th:last-child")?.textContent).toBe(
      "Set 5"
    )
  }
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.clear)
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  view.unmount()
  expect(portal()).toBeNull()
})
it("does not silently print a partial list and recovers after edits", () => {
  render(<WorkoutLog messages={m} />)
  change(m.names, "Press\n".repeat(11))
  expect(screen.getByRole("alert").textContent).toBe(m.many)
  expect(portal()?.textContent).toBe(m.many)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.print }).disabled
  ).toBe(true)
  change(m.names, "a".repeat(29))
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  expect(portal()?.textContent).toBe(m.long)
  change(m.names, "Press\n".repeat(9) + "A\u200dB\n \u200b ")
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    "A\u200dB"
  )
  const label = "🏋".repeat(28)
  change(m.names, ("\n  " + label + "  \n").repeat(10))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    label
  )
})
it("renders a keyboard-scrollable preview before hydration", () => {
  const html = renderToString(<WorkoutLog messages={m} />)
  expect(html).toContain("<table")
  expect(html).toContain('tabindex="0"')
  expect(html).not.toContain("workout-log-print")
})
