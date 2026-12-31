import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import FamilyTree from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function start() {
  render(<FamilyTree lang="en" messages={m} />)
  const [generations, paper, person] = screen.getAllByRole("combobox")
  const [name, detail] = screen.getAllByRole("textbox")
  return {
    generations: generations!,
    paper: paper!,
    person: person!,
    name: name!,
    detail: detail!,
    sheet: document.querySelector(".ancestry-print")!,
  }
}
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (el: HTMLElement, value: string) =>
  fireEvent.change(el, { target: { value } })
it("prints a blank chart and retains hidden branches when changing generations or paper", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { generations, paper, person, name, detail, sheet } = start()
  expect(sheet.querySelectorAll(".ancestry-box")).toHaveLength(15)
  press(m.print)
  expect(print).toHaveBeenCalledOnce()
  press("15 · Parent of 7")
  expect(document.activeElement).toBe(name)
  change(name, "李明")
  change(detail, "1932–2018")
  change(generations, "3")
  expect(sheet.querySelectorAll(".ancestry-box")).toHaveLength(7)
  expect(sheet.textContent).not.toContain("李明")
  expect(person).toHaveProperty("value", "0")
  change(person, "4")
  change(name, "Morgan")
  change(generations, "4")
  expect(person).toHaveProperty("value", "4")
  change(paper, "Letter")
  expect(sheet.getAttribute("data-paper")).toBe("Letter")
  expect(sheet.textContent).toContain("李明1932–2018")
  press("5 · Parent of 2 · Morgan")
  expect(name).toHaveProperty("value", "Morgan")
})
it("clears, restores and discards undo on a new edit", () => {
  const { name, sheet } = start()
  press(m.example)
  expect(sheet.textContent).toContain(m.sampleC)
  press(m.clear)
  expect(sheet.textContent).not.toContain(m.sampleA)
  press(m.undo)
  expect(name).toHaveProperty("value", m.sampleA)
  press(m.clear)
  change(name, "New")
  expect(screen.queryByText(m.undo)).toBeNull()
})
it("prevents printing invalid visible entries, then focuses and fixes them", () => {
  const { name, detail, sheet, generations } = start()
  press("8 · Parent of 4")
  change(name, "😁".repeat(25))
  change(detail, "x".repeat(13))
  expect(screen.getByRole("button", { name: m.print })).toHaveProperty(
    "disabled",
    true
  )
  expect(sheet.textContent).toBe(m.limits)
  change(generations, "3")
  expect(screen.queryByRole("alert")).toBeNull()
  change(generations, "4")
  fireEvent.click(screen.getByRole("alert").querySelector("button")!)
  expect(name).toHaveProperty("value", "😁".repeat(25))
  change(name, "😁".repeat(24))
  expect(detail.getAttribute("aria-invalid")).toBe("true")
  change(detail, "x".repeat(12))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(sheet.textContent).toContain("😁".repeat(24))
})
it("preserves handwriting lines for whitespace and targets the invalid field", () => {
  const { name, detail, sheet } = start()
  change(name, " ".repeat(40))
  change(detail, "  ")
  expect(sheet.querySelectorAll("bdi:empty")).toHaveLength(30)
  expect(screen.getByText(m.example)).toBeTruthy()
  change(detail, "x".repeat(13))
  press("2 · Parent of 1")
  change(name, "a".repeat(25))
  expect(
    document.getElementById(name.getAttribute("aria-describedby")!)?.textContent
  ).toBe(m.limits)
  fireEvent.click(screen.getByRole("alert").querySelector("button")!)
  expect(document.activeElement).toBe(detail)
  change(detail, "1932–2018")
  fireEvent.click(screen.getByRole("alert").querySelector("button")!)
  expect(document.activeElement).toBe(name)
})
