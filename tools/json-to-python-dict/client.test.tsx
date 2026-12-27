import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("loads an expression and downloads a Python file", async () => {
  render(<Tool messages={m} />)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.input))
  expect(output.value).toContain('"id": "007"')
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("data.py")
  expect(await file.text()).toBe("data = " + output.value + "\n")
  click(m.clear)
  expect(output.value).toBe("")
  fill(m.input, "{")
  screen.getByText(m.invalidJson)
  expect(output.placeholder).toBe("")
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
})
