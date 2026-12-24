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
  vi.useFakeTimers()
  render(<Client lang="en" messages={m} />)
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return screen.getByRole("button", { name })
}

function pick(...files: File[]) {
  fireEvent.change(document.querySelector("input")!, { target: { files } })
}
function tick() {
  act(() => {
    vi.advanceTimersByTime(150)
  })
}
const output = {
  width: 9,
  height: 1,
  blob: new Blob(["BM"], { type: "image/bmp" }),
}
test("previews and saves only the latest conversion", () => {
  fireEvent.click(button(m.example))
  tick()
  const worker = current()
  expect(worker.request.depth).toBe(24)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  expect(worker.terminate).toHaveBeenCalled()
  worker.reply(output)
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.change(screen.getByRole("slider"), { target: { value: "175" } })
  tick()
  expect(current().request).toMatchObject({ threshold: 175, depth: 1 })
  current().reply(output)
  expect(screen.getByAltText(m.preview)).toBeTruthy()
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(output.blob, m.sampleName + ".bmp")
  fireEvent.click(button(m.clear))
  expect(screen.queryByRole("img")).toBeNull()
  expect(document.activeElement).toBe(button(m.chooseFile))
})
test("handles failed files, clipboard images and worker errors", () => {
  pick(new File([], "corrupt.png"))
  tick()
  current().reply("failed")
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  const file = new File([], "logo.v2.png", { type: "image/png" })
  fireEvent.paste(document, { clipboardData: { files: [file] } })
  tick()
  expect(current().request.file).toBe(file)
  fireEvent.paste(document, { clipboardData: { files: [file] } })
  fireEvent.paste(document, { clipboardData: { files: [] } })
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.saveError)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "8" } })
  tick()
  current().reply(output)
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(output.blob, "logo.v2.bmp")
})
