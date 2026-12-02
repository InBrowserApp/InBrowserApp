import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import type { Result } from "./compare"
import messages from "./messages/en.json"

class TestWorker {
  static instances: TestWorker[] = []
  onmessage?: (event: MessageEvent<Result>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    TestWorker.instances.push(this)
  }

  finish(result: Result) {
    act(() => this.onmessage?.(new MessageEvent("message", { data: result })))
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  TestWorker.instances = []
})

function openFiles() {
  vi.stubGlobal("Worker", TestWorker)
  const { container, unmount } = render(<Client messages={messages} />)
  const inputs =
    container.querySelectorAll<HTMLInputElement>('input[type="file"]')
  const button = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.compare,
  })
  const original = new File([], "Original.docx")
  const revised = new File([], "Revised.docx")
  function select(side: number, file: File) {
    fireEvent.change(inputs[side]!, { target: { files: [file] } })
  }
  expect(button.disabled).toBe(true)
  select(0, original)
  expect(button.disabled).toBe(true)
  select(1, revised)
  expect(button.disabled).toBe(false)
  return { original, revised, button, select, container, unmount }
}

it("shows wording changes and clears the result when either file is replaced", () => {
  const { button, select, container, original, revised } = openFiles()
  fireEvent.click(button)
  const worker = TestWorker.instances[0]!
  expect(worker.postMessage).toHaveBeenCalledWith([original, revised])
  expect(button.getAttribute("aria-disabled")).toBe("true")
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  worker.finish({
    kind: "changes",
    parts: [
      { value: "Delivery by ", added: false, removed: false, count: 4 },
      { value: "Friday", added: false, removed: true, count: 1 },
      { value: "Monday", added: true, removed: false, count: 1 },
    ],
  })
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(container.querySelector("del bdi.sr-only")?.textContent).toContain(
    messages.removed
  )
  expect(container.querySelector("ins bdi.sr-only")?.textContent).toContain(
    messages.added
  )
  expect(container.querySelector("del")?.textContent).toContain("Friday")
  expect(container.querySelector("ins")?.textContent).toContain("Monday")
  select(1, new File([], "Next.docx"))
  expect(screen.queryByRole("heading", { name: messages.result })).toBeNull()
})

it("keeps files on failure and ignores obsolete results", () => {
  const { button, select } = openFiles()
  fireEvent.click(button)
  const old = TestWorker.instances[0]!
  select(1, new File([], "Next.docx"))
  expect(old.terminate).toHaveBeenCalledOnce()
  old.finish({ kind: "same" })
  expect(screen.getByRole("status").textContent).toBe("")

  fireEvent.click(button)
  old.finish({ kind: "same" })
  expect(screen.getByRole("status").textContent).toBe(messages.working)
  TestWorker.instances[1]!.finish({ kind: "invalid", name: "Next.docx" })
  expect(screen.getByRole("alert").textContent).toContain("Next.docx")
  expect(screen.getByText("Original.docx")).toBeTruthy()
  expect(screen.getByText("Next.docx")).toBeTruthy()

  fireEvent.click(button)
  TestWorker.instances[2]!.finish({ kind: "same" })
  expect(screen.getByRole("status").textContent).toBe(messages.same)
})

it("discards comparison results after leaving the tool", () => {
  const { button, unmount } = openFiles()
  fireEvent.click(button)
  const worker = TestWorker.instances[0]!
  unmount()
  worker.finish({ kind: "same" })
  expect(worker.terminate).toHaveBeenCalledOnce()
})
