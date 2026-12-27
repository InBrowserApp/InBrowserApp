import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("loads an expression and downloads a Python file", async () => {
  render(<Tool messages={m} />)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  click(m.example)
  expect(output.value).toContain("True")
  expect(output.value).toContain("None")
  expect(output.value).toContain('"id": "007"')
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("data.py")
  expect(await file.text()).toBe("data = " + output.value + "\n")
})
