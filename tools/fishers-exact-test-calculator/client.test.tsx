import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const paste = (text: string) =>
  fireEvent.paste(screen.getAllByRole("textbox")[3]!, {
    clipboardData: { getData: () => text },
  })
it("loads the example and removes stale results while editing or clearing", () => {
  render(<Tool lang="he" messages={m} />)
  click(m.example)
  screen.getByText("0.00275945619")
  const first = screen.getByLabelText("Group A · Yes")
  expect(document.activeElement).toBe(first)
  fireEvent.change(first, { target: { value: "1.5" } })
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.two)).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  expect(paste("1")).toBe(true)
  expect(paste("42\r\n")).toBe(true)
})
it("invalidates exports after a bad paste and recovers with the next table", () => {
  render(<Tool lang="en" messages={m} />)
  paste("1\t2\n0\t4")
  screen.getByText("∞")
  paste("1\t2")
  screen.getByText(m.shape)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  paste("0 0\n1 3")
  screen.getByText(m.margin)
  paste("5000 0\n0 5000")
  screen.getByText(m.two)
  expect(screen.getAllByText("< 1E-12")).toHaveLength(2)
  paste("1 49\n40 10")
  screen.getByText("> 0.999999999")
})
