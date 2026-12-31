import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { schedule, stepCents } from "./core/schedule"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("local steps are positive amounts in cents", () => {
  for (const value of ["", "-1", "0", "1,000", "0.001", "100000.01", "1e2"])
    expect(stepCents(value, "en")).toBeUndefined()
  expect(stepCents("100000", "en")).toBe(10000000)
  expect(stepCents("０，０１", "fr")).toBe(1)
  expect(stepCents("١٫٢٥", "ar")).toBe(125)
})
test("pairs both directions and advances by calendar weeks through leap day", () => {
  const up = schedule(15, false, "2024-02-22")
  const down = schedule(15, true, "")
  expect(up).toHaveLength(52)
  expect(up.at(-1)).toMatchObject({
    week: 52,
    total: 20670,
    date: Date.UTC(2025, 1, 13),
  })
  expect(up[1]?.date).toBe(Date.UTC(2024, 1, 29))
  expect(up.map((r) => r.amount)).toEqual(down.map((r) => r.amount).reverse())
  expect(down.at(-1)?.total).toBe(20670)
})
test("previews, corrects and prints the selected plan", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Client messages={m} lang="en" />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const button = screen.getByRole("button", { name: m.print })
  const sheet = document.querySelector(".challenge-print")!
  expect(container.querySelectorAll("tbody tr")).toHaveLength(52)
  expect(container.querySelector("[role=status]")?.textContent).toContain(
    "1,378"
  )
  change(m.step, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  expect(sheet.textContent).toBe(m.error)
  expect(button).toHaveProperty("disabled", true)
  change(m.step, "0.50")
  change(m.order, "down")
  const date = screen.getByLabelText<HTMLInputElement>(m.start)
  date.setCustomValidity("Invalid")
  fireEvent.keyUp(date, { key: "2" })
  expect(button).toHaveProperty("disabled", true)
  expect(screen.getByRole("alert").textContent).toBe(m.dateError)
  change(m.step, "0")
  expect(screen.getByRole("alert").textContent).toContain(m.error)
  expect(screen.getByRole("alert").textContent).toContain(m.dateError)
  change(m.step, "0.50")
  date.setCustomValidity("")
  fireEvent.blur(date)
  expect(button).toHaveProperty("disabled", false)
  expect(sheet.querySelectorAll("tbody tr")).toHaveLength(52)
  change(m.start, "2024-12-31")
  change(m.paper, "Letter")
  expect(container.querySelector("[role=status]")?.textContent).toContain(
    "689.00"
  )
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  expect(sheet.querySelector("td")?.textContent).toBe("12/31")
  expect(sheet.querySelector("td bdi")?.textContent).toBe("26.00")
  fireEvent.click(button)
  expect(print).toHaveBeenCalledOnce()
})
