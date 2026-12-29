import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import MedicationTracker from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const view = <MedicationTracker lang="en" messages={m} />
const dates = (root: Element) =>
  Array.from(root.querySelectorAll("time"), (t) => t.dateTime)
it("prints ten scheduled doses with a box for each of seven local calendar days", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 30, 23, 55))
  expect(renderToString(view)).not.toContain("<table")
  const { container, unmount } = render(view)
  const paper = document.querySelector(".med-print")!
  for (const root of [container, paper]) {
    expect(dates(root)[0]).toBe("2026-12-30")
    expect(dates(root)[6]).toBe("2027-01-05")
    expect(root.querySelectorAll<HTMLTableRowElement>("tbody tr")).toHaveLength(
      10
    )
    for (const row of root.querySelectorAll<HTMLTableRowElement>("tbody tr")) {
      expect(row.cells).toHaveLength(10)
      expect(row.querySelectorAll(".med-check")).toHaveLength(7)
    }
    expect(root.textContent).toContain(m.guide)
  }
  unmount()
  expect(document.querySelector(".med-print")).toBeNull()
})

it("keeps the selected week when printing an undated copy", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(view)
  fireEvent.change(screen.getByLabelText(m.start), {
    target: { value: "2024-02-27" },
  })
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  const paper = document.querySelector(".med-print")!
  expect(paper.getAttribute("data-size")).toBe("Letter")
  const blank = screen.getByLabelText(m.blank)
  fireEvent.click(blank)
  expect(dates(container)).toEqual([])
  expect(dates(paper)).toEqual([])
  expect(paper.querySelectorAll("thead th")).toHaveLength(10)
  fireEvent.click(screen.getByRole("button"))
  expect(window.print).toHaveBeenCalledOnce()
  fireEvent.click(blank)
  expect(dates(paper)).toEqual([
    "2024-02-27",
    "2024-02-28",
    "2024-02-29",
    "2024-03-01",
    "2024-03-02",
    "2024-03-03",
    "2024-03-04",
  ])
  expect(dates(container)).toEqual(dates(paper))
})

it("removes stale print content for an invalid week and lets the user recover", () => {
  render(view)
  const input = screen.getByLabelText(m.start)
  const print = screen.getByRole<HTMLButtonElement>("button")
  for (const value of ["", "9999-12-26"]) {
    fireEvent.change(input, { target: { value } })
    expect(print.disabled).toBe(true)
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(document.querySelector("table")).toBeNull()
    expect(document.querySelector(".med-print")?.textContent).toBe(m.invalid)
  }
  fireEvent.click(screen.getByLabelText(m.blank))
  expect(print.disabled).toBe(false)
  fireEvent.click(screen.getByLabelText(m.blank))
  fireEvent.change(input, { target: { value: "9999-12-25" } })
  expect(print.disabled).toBe(false)
  expect(dates(document.querySelector(".med-print")!)[6]).toBe("9999-12-31")
})
