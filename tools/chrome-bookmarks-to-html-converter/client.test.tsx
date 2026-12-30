import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/bookmarks"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("supports a sample, download, replacement, worker failure and clear", async () => {
  const worker = {
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: (_e: { data: Result }) => {},
    onerror: () => {},
  }
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        return worker
      }
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.busy)).toBeTruthy()
  const data = await convert(worker.postMessage.mock.calls[0]![0])
  if ("error" in data) throw Error(data.error)
  act(() => worker.onmessage({ data }))
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(data.file, "bookmarks.html")
  const replace = () =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File(["{}"], "Bookmarks")] },
    })
  replace()
  expect(screen.queryByText(m.download)).toBeNull()
  act(() =>
    worker.onmessage({
      data: { ...data, preview: [["", "A", ""]], total: 30, skipped: 1 },
    })
  )
  expect(screen.getByText(m.preview)).toBeTruthy()
  replace()
  act(() => worker.onmessage({ data: { error: "empty", skipped: 7 } }))
  expect(screen.getByRole("alert").textContent).toContain(m.skipped + " 7")
  replace()
  act(() => worker.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(
    screen.getByText(m.chooseFile).closest("button")
  )
})
