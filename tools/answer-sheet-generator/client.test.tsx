import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Generator from "./client"
import { layout } from "./core/layout"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("balances consecutive columns within one page for every question count", () => {
  for (let n = 1; n <= 100; n++) {
    for (const duplicate of [false, true]) {
      const { columns, rows, two } = layout(String(n), duplicate)!
      expect(two).toBe(duplicate && n <= 25)
      expect(columns).toBeLessThanOrEqual(two ? 3 : 4)
      expect(rows).toBeLessThanOrEqual(two ? 10 : 25)
      expect(columns * rows).toBeGreaterThanOrEqual(n)
      expect((columns - 1) * rows).toBeLessThan(n)
    }
  }
})
it.each(["", "0", "-1", "1.5", "101"])("rejects invalid count %s", (value) => {
  expect(layout(value, false)).toBeNull()
})
it("prints a single matching page and keeps two-up sheets within the short quiz limit", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Generator messages={m} />)
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  const page = () => document.querySelector(".bubble-print")!
  const copy = () => page().querySelectorAll(".bubble-copy")
  const rows = () => page().querySelectorAll(".bubble-row")
  const button = screen.getByRole("button", { name: m.print })
  expect(rows()).toHaveLength(50)
  expect(rows()[0]!.textContent).toBe("1ABCD")
  expect(rows()[49]!.textContent).toBe("50ABCD")
  expect(screen.getByRole("checkbox")).toHaveProperty("disabled", true)
  change(m.questions, "25")
  fireEvent.click(screen.getByRole("checkbox"))
  change(m.choices, "12345")
  change(m.title, "Unit 1")
  change(m.paper, "letter")
  expect(page().getAttribute("data-paper")).toBe("letter")
  expect(copy()).toHaveLength(2)
  expect(copy()[0]!.textContent).toBe(copy()[1]!.textContent)
  expect(copy()[0]!.textContent).toContain("Unit 1")
  expect(rows()[25]!.textContent).toBe("112345")
  expect(container.querySelector(".bubble-paper")!.innerHTML).toBe(
    page().querySelector(".bubble-paper")!.innerHTML
  )
  fireEvent.click(button)
  expect(print).toHaveBeenCalledOnce()
  change(m.questions, "100")
  expect(copy()).toHaveLength(1)
  expect(rows()).toHaveLength(100)
  change(m.questions, "101")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(button).toHaveProperty("disabled", true)
  expect(page()).toBeNull()
})

it("keeps the version suffix and reports long titles without silently truncating", () => {
  render(<Generator messages={m} />)
  const input = screen.getByLabelText(m.title)
  const version = "W".repeat(70) + " Version B"
  fireEvent.change(input, { target: { value: version + "!" } })
  expect(screen.getByRole("alert").textContent).toBe(m.titleLimit)
  expect(screen.getByRole("button", { name: m.print })).toHaveProperty(
    "disabled",
    true
  )
  expect(document.querySelector(".bubble-print")).toBeNull()
  fireEvent.change(input, { target: { value: version } })
  expect(
    document.querySelector(".bubble-print .bubble-heading")!.textContent
  ).toBe(version)
})
