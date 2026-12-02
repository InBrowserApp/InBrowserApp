import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import type { Update } from "./fill"
import messages from "./messages/en.json"

class TestWorker {
  static workers: TestWorker[] = []
  onmessage?: (event: MessageEvent<Update>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    TestWorker.workers.push(this)
  }

  send(data: Update) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  TestWorker.workers = []
})

function start() {
  vi.stubGlobal("Worker", TestWorker)
  const { unmount } = render(<Client messages={messages} lang="en" />)
  const template = new File(["Your template"], "Letter.docx")
  const data = new File(["Name\nAlex"], "People.csv")
  const generate = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.generate,
  })
  function select(name: string, file: File) {
    const region = screen.getByRole("region", { name })
    const input = region.querySelector<HTMLInputElement>("input[type=file]")!
    fireEvent.change(input, { target: { files: [file] } })
  }
  expect(generate.disabled).toBe(true)
  select(messages.template, template)
  expect(generate.disabled).toBe(true)
  select(messages.data, data)
  generate.focus()
  fireEvent.click(generate)
  const active = TestWorker.workers[0]!
  expect(active.postMessage).toHaveBeenCalledWith([template, data])
  return { active, select, generate, unmount }
}

it("shows progress and provides a named ZIP download", async () => {
  const { active, generate } = start()
  expect(generate.getAttribute("aria-disabled")).toBe("true")
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  active.send({ kind: "progress", done: 1, total: 2 })
  expect(screen.getByRole("status").textContent).toContain("1 of 2")
  expect(document.activeElement).toBe(generate)
  active.send({ kind: "ready", archive: new Blob(["zip files"]) })
  const link = await screen.findByRole("link", { name: messages.download })
  expect(link.getAttribute("download")).toBe("word-documents.zip")
  expect(document.activeElement).toBe(link)
  expect(active.terminate).toHaveBeenCalledOnce()
})

it("preserves files on an error and discards obsolete worker updates", () => {
  const { active, select, generate } = start()
  active.send({ kind: "missingFields", fields: ["City"] })
  expect(screen.getByRole("alert").textContent).toContain("City")
  expect(screen.getByText("Letter.docx")).toBeTruthy()
  expect(screen.getByText("People.csv")).toBeTruthy()

  fireEvent.click(generate)
  const old = TestWorker.workers[1]!
  select(messages.data, new File(["City\nParis"], "New list.csv"))
  expect(old.terminate).toHaveBeenCalledOnce()
  old.send({ kind: "progress", done: 1, total: 2 })
  expect(screen.getByRole("status").textContent).toBe("")
  old.send({ kind: "ready", archive: new Blob() })
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  expect(screen.getByText("New list.csv")).toBeTruthy()
})

it("discards a late result after leaving the tool", () => {
  const { active, unmount } = start()
  unmount()
  active.send({ kind: "ready", archive: new Blob() })
  expect(active.terminate).toHaveBeenCalledOnce()
})
