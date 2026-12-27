// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import m from "./messages/en.json"
import Client from "./client"
test("adjusts precision and clears stale results on invalid input", () => {
  render(<Client lang="en" messages={m} />)
  const field = (name: string) =>
    screen.getByLabelText(name) as HTMLTextAreaElement
  const change = (value: string) =>
    fireEvent.change(field(m.input), { target: { value } })
  change("0:01")
  expect(field(m.decimal).value).toBe("0.0167")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } })
  expect(field(m.decimal).value).toBe("0.02")
  change("1:99")
  screen.getByRole("alert")
  expect(field(m.time).value).toBe("")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(field(m.input))
  fireEvent.click(screen.getByText(m.example))
  expect(field(m.time).value).toContain("7:15:00")
  const initial = field(m.input).value
  expect(field(m.input).selectionStart).toBe(0)
  expect(field(m.input).selectionEnd).toBe(initial.length)
  fireEvent.paste(field(m.input), {
    clipboardData: { getData: () => "0\n".repeat(501) },
  })
  expect(field(m.input).value).toBe(initial)
  expect(field(m.decimal).value).toBe("")
  screen.getByText(m.limit)
  fireEvent.paste(field(m.input), { clipboardData: { getData: () => initial } })
  expect(screen.queryByRole("alert")).toBeNull()
  change("1:30")
  expect(field(m.decimal).value).toBe("1.5")
})
