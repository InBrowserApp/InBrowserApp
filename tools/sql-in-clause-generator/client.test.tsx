// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import m from "./messages/en.json"
import Client from "./client"
test("clears stale output and recovers after mode changes and oversized pastes", async () => {
  render(<Client lang="en" messages={m} />)
  const field = screen.getByLabelText(m.input) as HTMLTextAreaElement
  const output = screen.getByLabelText(m.result) as HTMLTextAreaElement
  const copy = () =>
    screen.getByRole("button", { name: m.copy }) as HTMLButtonElement
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  await Promise.resolve()
  expect(field.selectionStart).toBe(0)
  expect(field.selectionEnd).toBe(field.value.length)
  expect(output.value).toContain("O''Brien")
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "integer" },
  })
  expect(output.value).toBe("")
  screen.getByText(m.invalid.replace("{line}", "2"))
  fireEvent.change(field, { target: { value: "001" } })
  expect(output.value).toBe("IN (1)")
  fireEvent.paste(field, {
    clipboardData: { getData: () => "1\n".repeat(1001) },
  })
  expect(copy().disabled).toBe(true)
  screen.getByText(m.limit)
  fireEvent.change(field, { target: { value: "2" } })
  expect(output.value).toBe("IN (2)")
  fireEvent.click(screen.getByText(m.clear))
  expect(output.value).toBe("")
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toBe("IN (547, 998, 1024)")
})
