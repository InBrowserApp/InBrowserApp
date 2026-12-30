import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import BloodSugarLog from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const view = <BloodSugarLog lang="en" messages={m} />
const dates = (root: Element) =>
  Array.from(root.querySelectorAll("time"), (t) => t.dateTime)
it("prints paired meal rows and one bedtime and notes cell per local day", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 30, 23, 55))
  expect(renderToString(view)).not.toContain("<table")
  const { container, unmount } = render(view)
  const paper = document.querySelector(".glucose-print")!
  for (const root of [container, paper]) {
    expect(dates(root)[0]).toBe("2026-12-30")
    expect(dates(root)[6]).toBe("2027-01-05")
    expect(root.querySelector("h2")?.textContent).toContain("(mg/dL)")
    expect(root.querySelectorAll("tbody")).toHaveLength(7)
    for (const day of root.querySelectorAll("tbody")) {
      expect(day.querySelectorAll("tr")).toHaveLength(2)
      expect(day.querySelectorAll("td:not([rowspan])")).toHaveLength(6)
      expect(day.querySelectorAll('td[rowspan="2"]')).toHaveLength(2)
      expect(
        Array.from(
          day.querySelectorAll('th[scope="row"]'),
          (cell) => cell.textContent
        )
      ).toEqual([m.before, m.after])
    }
  }
  unmount()
  expect(document.querySelector(".glucose-print")).toBeNull()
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
  const paper = document.querySelector(".glucose-print")!
  expect(paper.getAttribute("data-size")).toBe("Letter")
  fireEvent.change(screen.getByLabelText(m.unit), {
    target: { value: "mmol/L" },
  })
  const blank = screen.getByLabelText(m.blank)
  fireEvent.click(blank)
  expect(dates(container)).toEqual([])
  expect(screen.getByLabelText(m.start)).toHaveProperty("value", "")
  expect(dates(paper)).toEqual([])
  for (const root of [container, paper]) {
    expect(root.querySelector("h2")?.textContent).toContain("(mmol/L)")
    expect(root.querySelectorAll("thead th")).toHaveLength(7)
  }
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
  expect(screen.getByLabelText(m.start)).toHaveProperty("value", "2024-02-27")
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
    expect(document.querySelector(".glucose-print")?.textContent).toBe(
      m.invalid
    )
  }
  fireEvent.click(screen.getByLabelText(m.blank))
  expect(print.disabled).toBe(false)
  fireEvent.click(screen.getByLabelText(m.blank))
  fireEvent.change(input, { target: { value: "9999-12-25" } })
  expect(print.disabled).toBe(false)
  expect(dates(document.querySelector(".glucose-print")!)[6]).toBe("9999-12-31")
})
