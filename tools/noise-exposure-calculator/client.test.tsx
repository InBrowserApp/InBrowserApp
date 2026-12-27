import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function change(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
}
it("copies a mixed shift, removes a period and clears the example", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  click(m.example)
  expect(screen.getAllByText("50%").length).toBe(2)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    [
      m.basis,
      m.dose + " · 100%",
      m.average + " · 85 dBA",
      m.duration + " · 5:00",
      m.note,
    ].join("\n")
  )
  expect(await screen.findByText(m.copied)).toBeTruthy()
  click("Remove period 1")
  expect(screen.getByText("82 dBA")).toBeTruthy()
  click(m.clear)
  expect(screen.queryByText("82 dBA")).toBeNull()
  click(m.add)
  expect(screen.getByRole("group", { name: "Period 2" })).toBeTruthy()
  click("Remove period 2")
})
it("reports errors and distinguishes doses very close to 100%", () => {
  render(<Calculator lang="en" messages={m} />)
  const level = screen.getByRole("textbox", { name: m.level })
  fireEvent.focus(level)
  change(m.level, "8")
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.blur(level)
  expect(screen.getByRole("alert").textContent).toBe(m.levelError)
  change(m.level, "85")
  fireEvent.blur(level)
  expect(screen.getByRole("alert").textContent).toBe(m.timeError)
  change(m.hours, "24")
  change(m.minutes, "1")
  expect(screen.getByRole("alert").textContent).toBe(m.dayError)
  change(m.minutes, "0")
  change(m.hours, "8")
  change(m.level, "84.9999")
  expect(screen.getAllByText("<100%").length).toBe(2)
  change(m.level, "85.0001")
  expect(screen.getAllByText(">100%").length).toBe(2)
})
it("keeps the first period when tabbing through a new one", () => {
  render(<Calculator lang="en" messages={m} />)
  change(m.level, "85")
  change(m.hours, "4")
  click(m.add)
  const [level, hours] = screen
    .getByRole("group", { name: "Period 2" })
    .querySelectorAll("input")
  fireEvent.focus(level!)
  fireEvent.change(level!, { target: { value: "91" } })
  fireEvent.blur(level!, { relatedTarget: hours })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.change(hours!, { target: { value: "1" } })
  expect(screen.getByText("100%")).toBeTruthy()
})

it("keeps the error associated with an invalid level after moving to hours and back", () => {
  render(<Calculator lang="en" messages={m} />)
  const level = screen.getByRole("textbox", { name: m.level })
  const hours = screen.getByRole("textbox", { name: m.hours })
  change(m.level, "79")
  fireEvent.blur(level, { relatedTarget: hours })
  expect(screen.getByRole("alert").textContent).toBe(m.levelError)
  change(m.hours, "8")
  fireEvent.focus(level)
  expect(level.getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
})
