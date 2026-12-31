import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert } from "./core/package"
import type { Request, Result } from "./core/notes"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("switches preview and download together, replaces and clears the file", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(input: Request) {
        const data: Result = input.file
          ? { error: "empty" }
          : await convert(input)
        if ("file" in data) data.protected = input.html
        this.onmessage(new MessageEvent("message", { data }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("Paris")
  fireEvent.click(screen.getByRole("checkbox"))
  await screen.findByText("<b>Paris</b>")
  expect(screen.getByText(m.protected)).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("anki-notes.csv")
  expect(await blob.text()).toContain("<b>Paris</b>")
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [new File([], "a.apkg")] },
  })
  await screen.findByText(m.empty)
  expect(screen.queryByRole("checkbox")).toBeNull()
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})
test("handles missing worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.error)
})
test("worker posts results", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as unknown as (e: { data: Request }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  await worker.onmessage({ data: { file: null, html: false } })
  expect(worker.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({ total: 3 })
  )
})
