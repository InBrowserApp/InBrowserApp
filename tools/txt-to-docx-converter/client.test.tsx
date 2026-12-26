import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import { maxBytes } from "./text"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(label: string) {
  fireEvent.click(screen.getByText(label))
}

it("sends the edited sample and print settings, handles worker failures, and clears the draft", () => {
  const send = vi.fn()
  let worker: Worker
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        worker = this as unknown as Worker
      }
      postMessage = send
      terminate = vi.fn()
    }
  )
  render(<Client messages={m} />)
  click(m.example)
  click(m.letter)
  click(m.mono)
  click(m.download)
  expect(send).toHaveBeenCalledWith({
    text: m.sample,
    letter: true,
    mono: true,
  })
  act(() => worker.onerror!(new ErrorEvent("error")))
  expect(screen.getByText(m.failed)).toBeTruthy()
  click(m.download)
  const data = new Blob(["word"])
  act(() => worker.onmessage!(new MessageEvent("message", { data })))
  expect(downloadBlob).toHaveBeenCalledWith(data, "document.docx")
  expect(screen.getByText(m.ready)).toBeTruthy()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.download })
  )
  click(m.clear)
  expect(screen.getByRole<HTMLTextAreaElement>("textbox").value).toBe("")
  expect(screen.queryByText(m.ready)).toBeNull()
})

it("preserves the loaded draft on bad imports and blocks invalid pasted text", async () => {
  const { container } = render(<Client messages={m} />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  function open(data: BlobPart, name = "notes.v2.TXT") {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([data], name)] },
    })
  }
  open("No stem", ".txt")
  await screen.findByDisplayValue("No stem")
  expect(screen.getByText("document.docx")).toBeTruthy()
  open("Résumé 🌊")
  await screen.findByText("notes.v2.docx")
  for (const [data, message] of [
    [new Uint8Array([255]), m.readError],
    [" ", m.readError],
    ["\u0000", m.readError],
    [new Uint8Array(maxBytes + 1), m.limit],
  ] as const) {
    open(data)
    await screen.findByText(message)
    expect(editor.value).toBe("Résumé 🌊")
    fireEvent.change(editor, { target: { value: "edit" } })
    fireEvent.change(editor, { target: { value: "Résumé 🌊" } })
  }
  fireEvent.change(editor, { target: { value: "\u0001" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalidText)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.download }).disabled
  ).toBe(true)
  fireEvent.change(editor, { target: { value: "a".repeat(70000) } })
  expect(editor.getAttribute("wrap")).toBe("off")
  fireEvent.change(editor, { target: { value: "   " } })
  click(m.clear)
  expect(editor.value).toBe("")
})
