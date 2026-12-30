import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import m from "./messages/en.json"
import ChoreChart from "./client"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (el: HTMLElement, value: string) =>
  fireEvent.change(el, { target: { value } })
it("prints a blank sheet, reorders the same weekdays and restores the example", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<ChoreChart lang="en" messages={m} />)
  const sheet = document.querySelector(".chore-print")!
  expect(sheet.querySelectorAll("td span")).toHaveLength(70)
  press(m.example)
  expect(sheet.querySelectorAll("td span")).toHaveLength(59)
  const first = screen.getAllByRole("combobox")[0]!
  change(first, "0")
  const row = sheet.querySelectorAll("tbody tr")[1]!
  expect(
    [...row.querySelectorAll("td")].slice(1).map((cell) => cell.textContent)
  ).toEqual(["—", "—", "", "—", "—", "", "—"])
  press(m.twice + " · Tuesday")
  expect(sheet.querySelectorAll("td span")).toHaveLength(58)
  press(m.twice + " · Tuesday")
  change(screen.getAllByRole("combobox")[1]!, "Letter")
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  press(m.print)
  expect(print).toHaveBeenCalledOnce()
  press(m.clear)
  expect(sheet.querySelectorAll("td span")).toHaveLength(70)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
})
it("keeps overlong text editable and prevents printing until corrected", () => {
  render(<ChoreChart lang="en" messages={m} />)
  const [chore, name] = screen.getAllByRole("textbox")
  change(chore!, "洗".repeat(25))
  screen.getByRole("alert")
  expect(screen.getByRole("button", { name: m.print })).toHaveProperty(
    "disabled",
    true
  )
  change(chore!, "洗".repeat(24))
  change(name!, "x".repeat(13))
  screen.getByRole("alert")
  change(name!, "x".repeat(12))
  expect(screen.queryByRole("alert")).toBeNull()
})
