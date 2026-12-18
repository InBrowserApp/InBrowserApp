import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import { counts, generate, initial, operations } from "./core/drill"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("balances all operation combinations without repeating an equation", () => {
  for (let mask = 1; mask < 16; mask++) {
    const selected = operations.filter((_, i) => mask & (1 << i))
    for (const count of counts) {
      const items = generate({ ...initial, selected, count, limit: 10 })
      expect(new Set(items.map(({ a, b, op }) => [a, b, op].join())).size).toBe(
        count
      )
      for (const key of selected) {
        expect(items.filter((p) => p.op === key)).toHaveLength(
          count / selected.length
        )
      }
      for (const { a, b, op, answer } of items) {
        expect(answer).toBe(
          { add: a + b, subtract: a - b, multiply: a * b, divide: a / b }[op]
        )
        expect(Number.isInteger(answer) && answer >= 0).toBe(true)
        expect(
          {
            add: answer,
            subtract: a,
            multiply: Math.max(a, b),
            divide: Math.max(b, answer),
          }[op]
        ).toBeLessThanOrEqual(10)
      }
    }
  }
})
const click = (name: string) => fireEvent.click(screen.getByText(name))
test("keeps the same questions in both print pages and the answer preview", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Generator lang="en" messages={m} />)
  const sheet = () => container.querySelector("ol")!.textContent
  const page = document.querySelector(".drill-print")!
  const before = sheet()
  expect(page.querySelectorAll("ol")).toHaveLength(1)
  click(m.key)
  const answers = sheet()
  expect(answers).not.toBe(before)
  click(m.include)
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  expect(page.getAttribute("data-size")).toBe("Letter")
  expect([...page.querySelectorAll("ol")].map((el) => el.textContent)).toEqual([
    before,
    answers,
  ])
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.sheet)
  expect(sheet()).toBe(before)
  click(m.shuffle)
  expect(sheet()).not.toBe(before)
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "36" } })
  expect(container.querySelectorAll("li")).toHaveLength(36)
})
test("requires a selection and enables only relevant ranges", () => {
  const { container } = render(<Generator lang="en" messages={m} />)
  const toggle = (name: string) =>
    fireEvent.click(screen.getByRole("checkbox", { name }))
  toggle(m.add)
  toggle(m.subtract)
  screen.getByRole("alert")
  expect(screen.getByRole("button", { name: m.print })).toHaveProperty(
    "disabled",
    true
  )
  expect(document.querySelector(".drill-print")).toBeNull()
  toggle(m.divide)
  expect(screen.getByLabelText(m.factor)).toHaveProperty("disabled", false)
  expect(screen.getByLabelText(m.limit)).toHaveProperty("disabled", true)
  expect(container.querySelectorAll("li")).toHaveLength(24)
})
