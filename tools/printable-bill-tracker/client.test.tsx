import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import BillTracker from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const portal = () => document.querySelector(".bill-tracker-print")
it("keeps the yearly preview and print sheet in sync", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const view = render(<BillTracker lang="en" messages={m} />)
  expect(portal()?.getAttribute("data-size")).toBe("A4")
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  change(m.paper, "Letter")

  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.names))
  expect(portal()?.getAttribute("data-size")).toBe("Letter")
  for (const sheet of [view.container, portal()!]) {
    expect(sheet.textContent).toContain(m.legend)
    expect(sheet.querySelectorAll("tbody tr")).toHaveLength(12)
    expect(sheet.querySelectorAll("tbody td")).toHaveLength(168)
    expect(sheet.querySelector("tbody th")?.textContent).toBe("Rent")
    expect(sheet.querySelector("thead th:last-child")?.textContent).toBe("Dec")
  }
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.clear)
  expect(portal()?.querySelector("tbody")?.textContent).toBe("")
  view.unmount()
  expect(portal()).toBeNull()
})
it("does not silently print a partial list and recovers after edits", () => {
  render(<BillTracker lang="en" messages={m} />)
  change(m.names, "Rent\n".repeat(13))
  expect(screen.getByRole("alert").textContent).toBe(m.many)
  expect(portal()?.textContent).toBe(m.many)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.print }).disabled
  ).toBe(true)
  change(m.names, "a".repeat(25))
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  expect(portal()?.textContent).toBe(m.long)
  change(m.names, "Rent\n".repeat(11) + "A\u200dB\n \u200b ")
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    "A\u200dB"
  )
  const label = "💡".repeat(24)
  change(m.names, ("\n  " + label + "  \n").repeat(12))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(portal()?.querySelector("tbody tr:last-child th")?.textContent).toBe(
    label
  )
})
it("renders a keyboard-scrollable preview before hydration", () => {
  const html = renderToString(<BillTracker lang="en" messages={m} />)
  expect(html).toContain("<table")
  expect(html).toContain('tabindex="0"')
  expect(html).not.toContain("bill-tracker-print")
})
