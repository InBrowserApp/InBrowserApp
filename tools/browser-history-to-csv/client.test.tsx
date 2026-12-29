import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Source, Result } from "./core/history"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("previews, downloads and clears the selected history without stale results", () => {
  const file = new Blob(["CSV"])
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      postMessage(source: Source) {
        if ("titles" in source)
          this.onmessage(
            new MessageEvent("message", {
              data: {
                total: 3,
                sites: 2,
                preview: [["2024", "", "Park"]],
                file,
              },
            })
          )
        else if (source.size)
          this.onmessage(
            new MessageEvent("message", { data: { error: "invalid" } })
          )
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("Park")).toBeTruthy()
  expect(screen.getByText("—")).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(file, "browser-history.csv")
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File([s], "History")] },
    })
  load("")
  expect(screen.getByText(m.busy)).toBeTruthy()
  expect(screen.queryByText(m.download)).toBeNull()
  load("bad")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports worker failure", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
