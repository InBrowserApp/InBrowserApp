import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit } from "./core/convert"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("loads an expression and downloads a returnable PHP file", async () => {
  render(<Tool messages={m} />)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.input))
  expect(output.value).toContain('"id" => "007"')
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("data.php")
  expect(await file.text()).toBe("<?php\n\nreturn " + output.value + ";\n")
  click(m.clear)
  expect(output.value).toBe("")
  fill(m.input, "{")
  screen.getByText(m.invalidJson)
  expect(output.placeholder).toBe("")
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
})
test("file failures hide exports and a pending read cannot overwrite newer edits", async () => {
  const view = render(<Tool messages={m} />)
  const open = (file: File) =>
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open(new File(['{"x":1}'], "data.json"))
  await screen.findByDisplayValue('{"x":1}')
  open(new File(["a".repeat(limit + 1)], "large.json"))
  screen.getByText(m.large)
  expect((screen.getByLabelText(m.output) as HTMLTextAreaElement).value).toBe(
    ""
  )
  open(new File([new Uint8Array([255])], "bad.json"))
  await screen.findByText(m.fileError)
  open(new File(["[]"], "slow.json"))
  fill(m.input, '{"x":2}')
  await screen.findByDisplayValue(/"x" => 2/)
})
