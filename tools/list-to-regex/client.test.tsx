import { it, expect, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("changes matching modes and removes stale output on error or clear", () => {
  render(<Client lang="en" messages={m} />)
  const source = screen.getByLabelText(m.input)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(source)
  expect(output.value).toBe("^(?:v1\\.2|C\\+\\+|A\\|B)$")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "ends" } })
  fireEvent.change(source, { target: { value: " foo " } })
  expect(output.value).toBe("foo$")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(output.value).toBe(" foo $")
  fireEvent.change(source, { target: { value: "a".repeat(100001) } })
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(output.value).toBe("")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(output.value).toBe("")
})

it("preserves native paste for valid selections and recovers from rejected pastes", () => {
  render(<Client lang="en" messages={m} />)
  const field = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  const paste = (data: string) =>
    fireEvent.paste(field, { clipboardData: { getData: () => data } })
  fireEvent.change(field, { target: { value: "A-B" } })
  field.setSelectionRange(1, 2)
  expect(paste("x")).toBe(true)
  expect(paste("x".repeat(99999))).toBe(false)
  expect(field.value).toBe("A-B")
  expect(screen.getByRole("alert").textContent).toContain(m.rejected)
  expect(field.getAttribute("aria-invalid")).toBe("false")
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  expect(output.value).toBe("")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "contains" },
  })
  expect(output.value).toBe("A-B")
  expect(screen.queryByRole("alert")).toBeNull()
  field.setSelectionRange(1, 2)
  expect(paste("\r\n".repeat(99998))).toBe(true)
  field.setSelectionRange(0, 0)
  expect(paste("ok")).toBe(true)
})
