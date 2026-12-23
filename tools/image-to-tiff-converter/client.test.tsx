import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply, Request } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const workers: TestWorker[] = []
function current() {
  return workers.at(-1)!
}
class TestWorker {
  onmessage?: (event: MessageEvent<Reply>) => void
  onerror?: () => void
  postMessage = vi.fn<(request: Request) => void>()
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

function pick(...files: File[]) {
  fireEvent.change(document.querySelector("input")!, { target: { files } })
}
const page = { width: 2, height: 3, preview: new Blob(), strip: new Blob() }
test("keeps prepared pages in order and exports without another worker", () => {
  fireEvent.click(button(m.example))
  expect(current().request).toEqual({ files: [], pixels: 0 })
  current().reply(["a", "b"].map((name) => ({ ...page, name })))
  const order = () =>
    screen
      .getAllByRole("listitem")
      .map((li) => li.querySelectorAll("bdi")[1]?.textContent)
  fireEvent.click(button("Move a down"))
  expect(order()).toEqual(["b", "a"])
  fireEvent.click(button("Move a up"))
  expect(order()).toEqual(["a", "b"])
  fireEvent.click(button("Remove a"))
  expect(order()).toEqual(["b"])
  const worker = current()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "600" } })
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ type: "image/tiff" }),
    "images.tiff"
  )
  expect(current()).toBe(worker)
  pick(new File([], "bad$&"))
  expect(current().request.pixels).toBe(6)
  current().reply({ invalid: "bad$&" })
  expect(screen.getByRole("alert").textContent).toContain("bad$&")
  expect(order()).toEqual(["b"])
  fireEvent.click(button(m.clear))
  expect(screen.queryByRole("list")).toBeNull()
})
test("rejects oversized batches, cancels safely and handles worker errors", () => {
  const file = new File([], "scan.jpg")
  pick(...Array(31).fill(file))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  pick(file)
  const worker = current()
  fireEvent.click(button(m.cancel))
  expect(worker.terminate).toHaveBeenCalled()
  worker.reply("failed")
  expect(screen.queryByRole("alert")).toBeNull()
  pick(file)
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})

test("a second drop cannot cancel pages in progress", () => {
  pick(new File([], "first.jpg"))
  const worker = current()
  const zone = document.querySelector("input")!.parentElement!
  fireEvent.drop(zone, {
    dataTransfer: { files: [new File([], "second.jpg")] },
  })
  expect(current()).toBe(worker)
  expect(worker.terminate).not.toHaveBeenCalled()
  worker.reply([{ ...page, name: "first.jpg" }])
  fireEvent.click(button("Remove first.jpg"))
  expect(screen.queryByRole("list")).toBeNull()
})
