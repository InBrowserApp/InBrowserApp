import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import type { Preset, Update } from "@workspace/office-compression"

class TestWorker {
  static workers: TestWorker[] = []
  onmessage?: (event: MessageEvent<Update>) => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    TestWorker.workers.push(this)
  }

  send(data: Update) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

let root: Root
let container: HTMLElement

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  TestWorker.workers = []
  vi.unstubAllGlobals()
})

function open() {
  vi.stubGlobal("Worker", TestWorker)
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<Client messages={messages} lang="en" />))

  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const button = Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent === messages.compress
  )!
  const status = container.querySelector('[role="status"]')!
  return {
    button,
    status,
    preset: (preset: Preset) =>
      container.querySelector<HTMLInputElement>(`input[value="${preset}"]`)!,
    select(file: File) {
      Object.defineProperty(input, "files", {
        value: [file],
        configurable: true,
      })
      act(() => input.dispatchEvent(new Event("change", { bubbles: true })))
    },
    compress() {
      act(() => button.click())
      return TestWorker.workers.at(-1)!
    },
  }
}

it("keeps focus through progress and provides the size summary and a named download", () => {
  const { button, status, preset, select, compress } = open()
  const source = new File([new Uint8Array(2048)], "Demo.PPTX")
  expect(button.disabled).toBe(true)
  expect(container.querySelector("fieldset legend")?.textContent).toBe(
    messages.imageQuality
  )
  expect(preset("balanced").checked).toBe(true)
  expect(preset("high").closest("label")?.textContent).toBe(messages.high)
  expect(preset("small").closest("label")?.textContent).toBe(messages.small)
  select(source)
  button.focus()
  const worker = compress()
  expect(worker.postMessage).toHaveBeenCalledWith({
    format: "pptx",
    file: source,
    preset: "balanced",
  })
  expect(status.textContent).toBe(messages.working)
  worker.send({ kind: "progress", done: 1, total: 2 })
  expect(status.textContent).toContain("1 of 2")
  expect(document.activeElement).toBe(button)

  worker.send({ kind: "ready", output: new Blob([new Uint8Array(1024)]) })
  const download = container.querySelector<HTMLAnchorElement>("a[download]")!
  expect(download.download).toBe("Demo-compressed.pptx")
  expect(status.textContent).toBe(messages.download)
  expect(document.activeElement).toBe(download)
  expect(container.querySelector("dl")?.textContent).toContain("2 KiB")
  expect(container.querySelector("dl")?.textContent).toContain("1 KiB")
  expect(container.querySelector("dl")?.textContent).toContain("50%")
})

it("discards stale worker replies after a preset or file change", () => {
  const { status, preset, select, compress } = open()
  const initial = new File(["a"], "Old.pptx")
  select(initial)
  const original = compress()
  act(() => preset("small").click())
  expect(original.terminate).toHaveBeenCalledOnce()
  original.send({ kind: "ready", output: new Blob() })
  expect(container.querySelector("a[download]")).toBeNull()

  const changed = compress()
  expect(changed.postMessage).toHaveBeenCalledWith({
    format: "pptx",
    file: initial,
    preset: "small",
  })
  const replacement = new File(["b"], "New.pptx")
  select(replacement)
  expect(changed.terminate).toHaveBeenCalledOnce()
  changed.send({ kind: "failed" })
  expect(container.querySelector('[role="alert"]')).toBeNull()
  const current = compress()
  expect(current.postMessage).toHaveBeenCalledWith({
    format: "pptx",
    file: replacement,
    preset: "small",
  })
  current.send({ kind: "noPictures" })
  expect(status.textContent).toBe(messages.noPictures)
})
