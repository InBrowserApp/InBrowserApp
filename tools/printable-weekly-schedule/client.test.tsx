import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { week } from "./core/week"
import Schedule from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
test("requires a complete calendar week including for early years", () => {
  expect(week("0001-01-01", 0)).toBeNull()
  expect(week("0001-01-01", 1)?.[6]?.getUTCDate()).toBe(7)
  expect(week("9999-12-31", 1)).toBeNull()
  expect(week("1900-02-29", 1)).toBeNull()
  expect(week("2024-03-10", 0)?.[6]?.toISOString()).toBe(
    "2024-03-16T00:00:00.000Z"
  )
})
const view = <Schedule lang="en" messages={m} />
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("starts on the local week and prints only the active sheet", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2024, 11, 31, 23, 55))
  vi.stubGlobal("print", vi.fn())
  expect(renderToString(view)).not.toContain("<table")
  const { container } = render(view)
  const headings = () =>
    Array.from(container.querySelectorAll("time"), (t) => t.dateTime)
  expect(headings()[0]).toBe("2024-12-30")
  expect(headings()[6]).toBe("2025-01-05")
  edit(m.date, "2024-03-01")
  edit(m.first, "6")
  expect(headings()[5]).toBe("2024-02-29")
  edit(m.start, "0")
  edit(m.end, "24")
  edit(m.slot, "30")
  edit(m.paper, "Letter")
  const sheet = document.querySelector(".weekly-print")!
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  expect(sheet.querySelectorAll("tbody tr")).toHaveLength(48)
  expect(sheet.querySelector("tbody tr:last-child th")?.textContent).toBe(
    "23:30"
  )
  fireEvent.click(screen.getByRole("button"))
  expect(window.print).toHaveBeenCalledOnce()
})
test("prevents printing invalid ranges and allows undated sheets", () => {
  const { container } = render(view)
  edit(m.end, "8")
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(screen.getByRole("button")).toHaveProperty("disabled", true)
  for (const label of [m.start, m.end])
    expect(screen.getByLabelText(label).getAttribute("aria-describedby")).toBe(
      screen.getByRole("alert").id
    )
  edit(m.end, "9")
  edit(m.date, "")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByLabelText(m.date).getAttribute("aria-invalid")).toBe(
    "true"
  )
  expect(document.querySelector(".weekly-print")).toBeNull()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(container.querySelector("caption")?.textContent).toContain(m.title)
  expect(document.querySelector("time")).toBeNull()
  expect(screen.getByRole("button")).toHaveProperty("disabled", false)
})
