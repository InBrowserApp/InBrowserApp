import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import BabyLog from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const view = <BabyLog lang="en" messages={m} />
it("uses the local calendar date and independent rows for feeds and diapers", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 31, 23, 55))
  expect(renderToString(view)).not.toContain("<time")
  const { container, unmount } = render(view)
  const print = document.querySelector(".baby-log-print")!
  for (const root of [container, print]) {
    expect(root.querySelector("time")?.dateTime).toBe("2026-12-31")
    expect(root.querySelectorAll("table")).toHaveLength(2)
    expect(root.querySelectorAll("tbody tr")).toHaveLength(32)
    expect(root.querySelectorAll("td span")).toHaveLength(32)
    expect(root.textContent).toContain("mL")
  }
  unmount()
  expect(document.querySelector(".baby-log-print")).toBeNull()
})
it("prints the selected unit and paper with a date or a blank line", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(view)
  const print = document.querySelector(".baby-log-print")!
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.date, "2024-02-29")
  change(m.unit, "US fl oz")
  change(m.paper, "Letter")
  expect(print.getAttribute("data-size")).toBe("Letter")
  const blank = screen.getByLabelText(m.blank)
  fireEvent.click(blank)
  for (const root of [container, print]) {
    expect(root.textContent).toContain("US fl oz")
    expect(root.querySelector("time")).toBeNull()
  }
  fireEvent.click(screen.getByRole("button"))
  expect(window.print).toHaveBeenCalledOnce()
  fireEvent.click(blank)
  expect(print.querySelector("time")?.dateTime).toBe("2024-02-29")
  change(m.date, "")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByRole("button")).toHaveProperty("disabled", true)
  expect(print.querySelector("table")).toBeNull()
  fireEvent.click(blank)
  expect(print.querySelectorAll("table")).toHaveLength(2)
})
