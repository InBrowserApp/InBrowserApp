import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import { example } from "./example"
import messages from "./messages/en.json"
import type { Response } from "./retrace.worker"

class TestWorker {
  static instances: TestWorker[] = []
  onmessage: ((event: MessageEvent<Response>) => void) | null = null
  onerror: (() => void) | null = null
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    TestWorker.instances.push(this)
  }
  resolve(data: Response) {
    this.onmessage?.(new MessageEvent("message", { data }))
  }
}

beforeEach(() => {
  TestWorker.instances = []
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("runs the sample and preserves the original stack alongside the retraced result", async () => {
  render(<Client messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const worker = TestWorker.instances[0]!
  expect(worker.postMessage).toHaveBeenCalledWith({
    mapping: expect.any(File),
    trace: example.trace,
  })
  expect(screen.getByLabelText(messages.input)).toHaveProperty(
    "value",
    example.trace
  )
  worker.resolve({ output: "original.Checkout.java:120", partial: false })
  expect(await screen.findByLabelText(messages.output)).toHaveProperty(
    "value",
    "original.Checkout.java:120"
  )
  expect(worker.terminate).toHaveBeenCalled()
})

it("waits for both inputs and ignores results after an edit", () => {
  const { container } = render(<Client messages={messages} />)
  const run = screen.getByRole("button", { name: messages.retrace })
  expect(run).toHaveProperty("disabled", true)
  const input = container.querySelector("input")!
  const trace = screen.getByLabelText(messages.input)
  fireEvent.change(input, {
    target: { files: [new File([example.mapping], "release.txt")] },
  })
  fireEvent.change(trace, { target: { value: example.trace } })
  fireEvent.click(run)
  const worker = TestWorker.instances[0]!
  fireEvent.change(trace, { target: { value: "another trace" } })
  worker.resolve({ output: "outdated trace", partial: false })
  expect(worker.terminate).toHaveBeenCalled()
  expect(screen.queryByLabelText(messages.output)).toBeNull()
})

it("recovers after an invalid mapping and explains an unchanged trace", async () => {
  const { container } = render(<Client messages={messages} />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  TestWorker.instances[0]!.resolve({ failed: true })
  expect((await screen.findByRole("alert")).textContent).toContain(
    messages.failed
  )
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [new File([example.mapping], "valid.txt")] },
  })
  fireEvent.click(screen.getByRole("button", { name: messages.retrace }))
  TestWorker.instances[1]!.resolve({ output: example.trace, partial: false })
  expect(await screen.findByText(messages.unchanged)).toBeTruthy()
})
