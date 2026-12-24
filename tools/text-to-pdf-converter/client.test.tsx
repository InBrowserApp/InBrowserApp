import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { decode } from "./core/decode"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function file(bytes: number[]) {
  return { arrayBuffer: async () => new Uint8Array(bytes).buffer } as File
}
test("decodes UTF-8 and both UTF-16 byte orders and normalizes line endings", async () => {
  expect(await decode(file([239, 187, 191, 65, 13, 10, 66, 13]))).toBe("A\nB\n")
  expect(await decode(file([255, 254, 45, 78]))).toBe("中")
  expect(await decode(file([254, 255, 78, 45]))).toBe("中")
  await expect(decode(file([65, 0]))).rejects.toThrow("Binary file")
  await expect(decode(file([255]))).rejects.toThrow(TypeError)
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const printNode = () =>
  document.querySelector<HTMLElement>("body > .txt-pdf-print")
const load = (f: File) =>
  fireEvent.change(document.querySelector("input[type=file]")!, {
    target: { files: [f] },
  })
test("prints only literal editable text with the selected layout", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<Tool messages={m} />)
  const editor = screen.getByRole("textbox")
  click(m.print)
  expect(print).not.toHaveBeenCalled()
  click(m.example)
  expect(printNode()?.textContent).toBe(m.sample)
  const literal = "# Heading\n\n  a\tb <i>**example**</i>"
  fireEvent.change(editor, { target: { value: literal } })
  const selects = screen.getAllByRole("combobox")
  ;["letter", "mono", "14"].forEach((value, i) =>
    fireEvent.change(selects[i]!, { target: { value } })
  )
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  expect(printNode()?.textContent).toBe(literal)
  expect(printNode()?.childElementCount).toBe(0)
  expect(printNode()?.dataset.size).toBe("letter")
  expect(printNode()?.style.fontFamily).toBe("monospace")
  expect(printNode()?.style.fontSize).toBe("14pt")
  click(m.clear)
  expect(document.activeElement).toBe(editor)
  expect(printNode()?.textContent).toBe("")
})
test("rejects malformed and empty files without replacing current content", async () => {
  render(<Tool messages={m} />)
  click(m.open)
  load(file([65, 66]))
  expect(screen.getByRole("status").textContent).toBe(m.reading)
  await waitFor(() => expect(printNode()?.textContent).toBe("AB"))
  load(file([32]))
  await screen.findByText(m.empty)
  load(file([0]))
  await screen.findByText(m.failed)
  expect(printNode()?.textContent).toBe("AB")
})
test("late file reads cannot overwrite new edits", async () => {
  render(<Tool messages={m} />)
  load(file([65]))
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "mine" } })
  await act(async () => {})
  expect(printNode()?.textContent).toBe("mine")
})
test("keeps the previous draft out of native printing while loading", async () => {
  render(<Tool messages={m} />)
  click(m.example)
  load(file([66]))
  expect(printNode()?.textContent).toBe("")
  await waitFor(() => expect(printNode()?.textContent).toBe("B"))
})
test("rejects oversized files, edits and pastes without truncation", () => {
  render(<Tool messages={m} />)
  const editor = screen.getByRole("textbox")
  const read = vi.fn()
  click(m.example)
  load({ size: 4000004, arrayBuffer: read } as unknown as File)
  expect(read).not.toHaveBeenCalled()
  expect(screen.getByText(m.limit)).toBeTruthy()
  const long = "x".repeat(1000001)
  const paste = (text: string) =>
    fireEvent.paste(editor, { clipboardData: { getData: () => text } })
  expect(paste("a")).toBe(true)
  expect(paste(long)).toBe(false)
  expect(printNode()?.textContent).toBe(m.sample)
  fireEvent.change(editor, { target: { value: long } })
  expect(printNode()?.textContent).toBe(m.sample)
  const unicode = "🔵".repeat(500001)
  fireEvent.change(editor, { target: { value: unicode } })
  expect(printNode()?.textContent?.length).toBe(unicode.length)
})
