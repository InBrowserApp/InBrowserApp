import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./core/merge"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const workers: TestWorker[] = []
function current() {
  return workers.at(-1)!
}
class TestWorker {
  onmessage?: (event: MessageEvent<Reply>) => void
  onerror?: () => void
  postMessage = vi.fn<(request: File[]) => void>()
  terminate = vi.fn()
  constructor() {
    workers.push(this)
  }
  reply(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
  get request() {
    return this.postMessage.mock.lastCall![0]
  }
}
beforeEach(() => {
  vi.stubGlobal("Worker", TestWorker)
  render(<Client lang="en" messages={m} />)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function pick(...names: string[]) {
  fireEvent.change(document.querySelector("input[type=file]")!, {
    target: { files: names.map((name) => new File([], name)) },
  })
}
test("reorders, cancels stale work, reports blank formulas and downloads", async () => {
  pick("a.xlsx", "b.xlsx")
  const first = current()
  fireEvent.click(button("Move b.xlsx up"), { detail: 0 })
  await new Promise<void>((r) => requestAnimationFrame(() => r()))
  expect(document.activeElement).toBe(button("Move b.xlsx down"))
  expect(first.terminate).toHaveBeenCalled()
  first.reply({ error: "failed" })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(current().request.map((f) => f.name)).toEqual(["b.xlsx", "a.xlsx"])
  const output = new Blob()
  current().reply({
    output,
    missing: 1,
    tabs: [{ index: 1, original: "A", final: "A (2)" }],
  })
  expect(screen.getByText("A (2)")).toBeTruthy()
  expect(screen.getByRole("alert").textContent).toBe(
    m.missing.replace("{count}", "1")
  )
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(output, "merged.xlsx")
  fireEvent.click(button("Move b.xlsx down"), { detail: 1 })
  expect(screen.queryByText(m.download)).toBeNull()
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  fireEvent.click(button(m.clear))
  expect(button(m.choose)).toBeTruthy()
})
test("rejects oversized batches, marks unreadable files and recovers on removal", () => {
  pick(...Array(31).fill("x.xlsx"))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  pick("good.xlsx", "bad.xlsx")
  current().reply({ error: "invalid", index: 1 })
  expect(screen.getByText(m.unreadable)).toBeTruthy()
  fireEvent.click(button("Remove bad.xlsx"))
  expect(screen.getByText(m.another)).toBeTruthy()
  pick("new.xlsx")
  current().reply({ output: new Blob(), missing: 0, tabs: [] })
  expect(screen.queryByRole("alert")).toBeNull()
})
