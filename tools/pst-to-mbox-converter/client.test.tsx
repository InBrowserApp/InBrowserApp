import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./worker"

let workers: TestWorker[]

class TestWorker {
  onmessage?: (event: MessageEvent<Reply>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    workers.push(this)
  }

  reply(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

function renderTool() {
  const { container } = render(<Client lang="en" messages={messages} />)
  const input = container.querySelector("input")!
  return (name: string) => {
    const file = new File(["data"], name)
    fireEvent.change(input, { target: { files: [file] } })
    const worker = workers.at(-1)!
    expect(worker.postMessage).toHaveBeenCalledWith({ file })
    return worker
  }
}

beforeEach(() => {
  workers = []
  vi.stubGlobal("Worker", TestWorker)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("downloads the chosen folder and clears its result when the selection changes", () => {
  const choose = renderTool()
  const worker = choose("archive.pst")
  expect(screen.getByRole("status").textContent).toBe(messages.indexing)
  worker.reply({
    kind: "folders",
    folders: [
      { id: 1, label: "Inbox", count: 2000 },
      { id: 3, label: "Sent Items", count: 3 },
    ],
  })
  const select = screen.getByRole("combobox", { name: messages.folder })
  expect(select).toHaveProperty("value", "1")
  expect(screen.getByText(/Messages: 2,000/)).toBeTruthy()
  fireEvent.change(select, { target: { value: "3" } })
  fireEvent.click(screen.getByRole("button", { name: messages.export }))
  expect(worker.postMessage).toHaveBeenLastCalledWith({ folder: 3 })
  expect(
    screen.getByRole("button", { name: messages.exporting })
  ).toHaveProperty("disabled", true)
  worker.reply({
    kind: "ready",
    file: new Blob(["mail"]),
    filename: "Sent Items.mbox",
    count: 2,
    partial: true,
  })
  expect(
    screen
      .getByRole("link", { name: messages.download })
      .getAttribute("download")
  ).toBe("Sent Items.mbox")
  expect(screen.getByRole("alert").textContent).toBe(messages.partial)
  fireEvent.change(select, { target: { value: "1" } })
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  fireEvent.click(screen.getByRole("button", { name: messages.export }))
  act(() => worker.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)
  expect(select).toHaveProperty("value", "1")
})

test("handles invalid and empty archives and ignores replies from replaced files", () => {
  const choose = renderTool()
  const invalid = choose("broken.pst")
  invalid.reply({ kind: "invalid" })
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)

  const empty = choose("empty.pst")
  expect(invalid.terminate).toHaveBeenCalled()
  invalid.reply({
    kind: "folders",
    folders: [{ id: 0, label: "Old", count: 3 }],
  })
  expect(screen.queryByRole("combobox")).toBeNull()
  empty.reply({ kind: "folders", folders: [] })
  expect(screen.getByRole("status").textContent).toBe(messages.empty)
})
