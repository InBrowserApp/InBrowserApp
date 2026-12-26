import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Printer from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const printed = (field: string) =>
  document.querySelector<HTMLElement>(
    '.envelope-print [data-field="' + field + '"]'
  )!

test("requires a recipient, treats pasted markup literally and prints only on request", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Printer lang="en" messages={m} />)
  expect(button(m.print).disabled).toBe(true)
  change(m.from, "Sender")
  change(m.to, "   ")
  expect(button(m.print).disabled).toBe(true)
  change(m.to, "A & B\n<address>\nExample City")
  expect(printed("to").textContent).toBe("A & B\n<address>\nExample City")
  expect(printed("to").childElementCount).toBe(0)
  expect(printed("from").textContent).toBe("Sender")
  change(m.size, "US #10")
  expect(printed("to").parentElement!.style.width).toBe("241.3mm")
  fireEvent.click(button("14 pt"))
  expect(printed("to").style.fontSize).toBe("14pt")
  expect(printed("from").style.fontSize).toBe("10pt")
  expect(print).not.toHaveBeenCalled()
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(button(m.clear))
  expect(printed("to").textContent).toBe("")
  expect(button(m.print).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(printed("to").textContent).toContain("Jamie")
  expect(document.activeElement).toBe(screen.getByLabelText(m.to))
})
test("reports both width and height overflow measured on the actual print copy", () => {
  render(<Printer lang="en" messages={m} />)
  Object.defineProperty(printed("to"), "scrollWidth", {
    configurable: true,
    value: 300,
  })
  Object.defineProperty(printed("from"), "scrollHeight", {
    configurable: true,
    value: 110,
  })
  fireEvent.click(button(m.example))
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  expect(button(m.print).disabled).toBe(true)
  Object.defineProperty(printed("to"), "scrollWidth", { value: 0 })
  Object.defineProperty(printed("from"), "scrollHeight", { value: 0 })
  change(m.size, "C5")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(button(m.print).disabled).toBe(false)
})
