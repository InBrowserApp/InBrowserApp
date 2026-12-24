import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply, Request } from "./core/merge"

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

test("reorders and sorts, cancels stale work and downloads full JSON", async () => {
  fireEvent.click(button(m.example))
  const first = current()
  fireEvent.click(button("Move local.json up"))
  expect(first.terminate).toHaveBeenCalled()
  expect(current().request.files[0]!.name).toBe("local.json")
  first.reply("failed")
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(button(m.sort))
  expect(current().request.files[0]!.name).toBe("base.json")
  current().reply({ invalid: [], text: "{}", overwrites: 1 })
  expect(screen.getByText(m.overwrites, { exact: false })).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "collect" },
  })
  expect(current().request.collect).toBe(true)
  const text = JSON.stringify(["x".repeat(7997) + "🌊", null])
  current().reply({ invalid: [], text, overwrites: 0 })
  expect(screen.getByRole("region").textContent).toBe(text.slice(0, 7999))
  expect(screen.getByText(m.partial)).toBeTruthy()
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.lastCall!
  expect(name).toBe("merged.json")
  expect(await blob.text()).toBe(text)
  fireEvent.click(button(m.clear))
  expect(button(m.choose)).toBeTruthy()
})
test("distinguishes invalid and incompatible inputs, a single file and a worker failure", () => {
  const add = (files: File[]) =>
    fireEvent.change(document.querySelector("input[type=file]")!, {
      target: { files },
    })
  add(Array(101).fill(new File([], "a")))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  add([new File([], "a"), new File([], "b")])
  current().reply({ invalid: [1] })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(button("Remove b"))
  current().reply({ invalid: [] })
  expect(screen.getByText(m.another)).toBeTruthy()
  add([new File([], "c")])
  current().reply({ invalid: [], mixed: true })
  expect(screen.getByText(m.mixed)).toBeTruthy()
  fireEvent.click(button(m.sort))
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
