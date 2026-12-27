// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"
import m from "./messages/en.json"
import Client from "./client"
test("resets dates on a month change and recovers invalid ranges", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const set = (name: string, value: string) =>
    fireEvent.change(container.querySelector('[name="' + name + '"]')!, {
      target: { value },
    })
  set("month", "2026-04")
  set("first", "16")
  fireEvent.click(
    screen.getByRole("button", { name: m.leave + " · Monday 20" })
  )
  screen.getByText("1,500.00")
  screen.getByText("1,540.00")
  set("last", "14")
  screen.getByText(m.order)
  expect(screen.queryByRole("status")).toBeNull()
  set("last", "30")
  screen.getByText("1,500.00")
  set("month", "2024-02")
  expect(screen.getAllByText("3,300.00").length).toBe(2)
  set("salary", "abc")
  screen.getByText(m.invalid)
  set("salary", "")
  screen.getByText(m.empty)
})
test("keeps the paid count first when pasting into RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  try {
    const { container } = render(<Client lang="he" messages={m} />)
    fireEvent.change(container.querySelector('[name="month"]')!, {
      target: { value: "2026-04" },
    })
    fireEvent.change(container.querySelector('[name="first"]')!, {
      target: { value: "16" },
    })
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u206611 / 22\u2069")
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
