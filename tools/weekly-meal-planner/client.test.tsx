import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import WeeklyMealPlanner from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const view = <WeeklyMealPlanner lang="en" messages={m} />
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const printSheet = () => document.querySelector(".meal-print")!
test("reorders the printed menu by weekday without moving meals to other days", () => {
  vi.stubGlobal("print", vi.fn())
  render(view)
  expect(screen.getAllByRole("textbox")).toHaveLength(22)
  expect(printSheet().querySelectorAll("li")).toHaveLength(12)
  change("Sunday · Dinner", "Roast")
  change("Monday · Lunch", "Wraps")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "0" } })
  const rows = printSheet().querySelectorAll("tbody tr")
  expect(rows[0]?.lastChild?.textContent).toBe("Roast")
  expect(rows[1]?.children[2]?.textContent).toBe("Wraps")
  fireEvent.click(screen.getByText(m.print))
  expect(window.print).toHaveBeenCalledOnce()
})
test("copies the whole list, skipping empty lines and preserving quantities", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(view)
  const items = Array.from({ length: 16 }, (_, i) => i + " g flour")
  change(m.list, "  " + items.join("\n\n") + "  ")
  expect(
    Array.from(printSheet().querySelectorAll("li"), (li) => li.textContent)
  ).toEqual(items)
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(items.join("\n")))
})
test("restores menu and grocery list together until the next edit", () => {
  render(view)
  change("Monday · Breakfast", "Toast")
  change(m.list, "Bread")
  fireEvent.click(screen.getByText(m.clear))
  expect(printSheet().textContent).not.toContain("Toast")
  expect(printSheet().textContent).not.toContain("Bread")
  fireEvent.click(screen.getByText(m.undo))
  expect(screen.getByDisplayValue("Toast")).toBeDefined()
  expect(screen.getByDisplayValue("Bread")).toBeDefined()
  fireEvent.click(screen.getByText(m.clear))
  change(m.list, "Eggs")
  expect(screen.queryByText(m.undo)).toBeNull()
})
