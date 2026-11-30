import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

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

beforeEach(() => {
  workers = []
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("runs the sample through the worker and saves one EML", () => {
  render(<Client messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  const worker = workers[0]!
  expect(worker.postMessage).toHaveBeenCalledWith(expect.any(File))
  expect(screen.getByRole("status").textContent).toBe(messages.converting)
  const eml = new Blob()
  worker.reply({ kind: "ready", eml })
  expect(screen.getByRole("status").textContent).toBe(messages.ready)
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(eml, "trail-survey.eml")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("keeps an errored file visible then accepts a replacement and cancellation", () => {
  const { container } = render(<Client messages={messages} />)
  const input = container.querySelector("input")!
  fireEvent.change(input, { target: { files: [new File([], "broken.msg")] } })
  workers[0]!.reply({ kind: "incomplete" })
  expect(screen.getByRole("alert").textContent).toBe(messages.incomplete)
  expect(screen.getByText("broken.msg")).toBeTruthy()

  fireEvent.change(input, { target: { files: [new File([], "updated.msg")] } })
  act(() => workers[1]!.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)

  fireEvent.change(input, { target: { files: [new File([], "retry.msg")] } })
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(workers[2]!.terminate).toHaveBeenCalledOnce()
  expect(screen.getByRole("button", { name: messages.sample })).toBeTruthy()
})
