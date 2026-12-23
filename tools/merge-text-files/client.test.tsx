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

test("sorts naturally, changes order and options, ignores stale results and downloads", () => {
  fireEvent.click(button(m.example))
  const initial = current()
  fireEvent.click(button(m.sort))
  expect(initial.terminate).toHaveBeenCalled()
  expect(current().request.files.map((f) => f.name)).toEqual([
    "day1.txt",
    "day2.txt",
    "day10.txt",
  ])
  initial.reply("failed")
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(button("Move day1.txt down"))
  fireEvent.click(button("Move day10.txt up"))
  expect(current().request.files.map((f) => f.name)).toEqual([
    "day2.txt",
    "day10.txt",
    "day1.txt",
  ])
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "none" } })
  expect(current().request).toMatchObject({ headings: true, separator: "none" })
  const output = new Blob(["ok"])
  current().reply({ invalid: [], output, preview: "ok", partial: true })
  expect(screen.getByText(m.partial)).toBeTruthy()
  fireEvent.click(button(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(output, "merged.txt")
  fireEvent.click(button(m.clear))
  expect(button(m.choose)).toBeTruthy()
})
test("blocks invalid, oversized and empty selections", () => {
  const pick = (files: File[]) =>
    fireEvent.change(document.querySelector("input[type=file]")!, {
      target: { files },
    })
  pick(Array(101).fill(new File([], "a")))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  pick([new File([], "bad"), new File([], "b")])
  current().reply({ invalid: [0], readFailed: false })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(button("Remove bad"))
  current().reply({
    invalid: [],
    output: new Blob(),
    preview: "",
    partial: false,
  })
  expect(screen.getByText(m.another)).toBeTruthy()
  pick([new File([], "c")])
  current().reply({
    invalid: [],
    output: new Blob(),
    preview: "",
    partial: false,
  })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button("Remove c"))
  act(() => current().onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})

test("keeps keyboard focus on an available move after reaching the list edge", async () => {
  fireEvent.click(button(m.example))
  fireEvent.click(button("Move day10.txt up"), { detail: 0 })
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  expect(document.activeElement).toBe(button("Move day10.txt down"))
  fireEvent.click(button("Move day2.txt up"), { detail: 0 })
  fireEvent.click(button("Move day2.txt down"), { detail: 0 })
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  expect(document.activeElement).toBe(button("Move day2.txt up"))
})
test("retains keyboard focus when a row moves into the middle", async () => {
  fireEvent.click(button(m.example))
  const down = button("Move day1.txt down")
  down.focus()
  fireEvent.click(down, { detail: 0 })
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  expect(document.activeElement).toBe(down)
})
