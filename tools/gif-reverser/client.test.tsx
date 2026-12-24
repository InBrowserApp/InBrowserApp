import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import GifReverser from "./client"
import type { Reply } from "./core/reverse"
import m from "./messages/en.json"

const jobs: Job[] = []
class Job {
  constructor() {
    jobs.push(this)
  }
  terminate = vi.fn()
  postMessage = vi.fn()
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
}
const file = new File(["gif"], "demo.GIF", { type: "image/gif" })
function setup() {
  vi.stubGlobal("Worker", Job)
  vi.stubGlobal(
    "URL",
    class extends URL {
      static override createObjectURL = () => "blob:local"
      static override revokeObjectURL = vi.fn()
    }
  )
  const { container } = render(<GifReverser lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function finish(data: Reply) {
  act(() => jobs.at(-1)!.onmessage({ data }))
}
const result = {
  kind: "done",
  width: 32,
  height: 20,
  count: 6,
  animation: file,
  poster: file,
} as const
test("cancels, retries and ignores stale replies after a mode change", () => {
  const pick = setup()
  pick()
  const first = jobs.at(-1)!
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalledOnce()
  click(m.retry)
  act(() => first.onmessage({ data: result }))
  expect(screen.queryByRole("link")).toBeNull()
  finish(result)
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "demo-reversed.gif"
  )
  click(m.play)
  click(m.stop)
  click(m.reverse)
  expect(screen.getByRole("link")).toBeTruthy()
  click(m.bounce)
  expect(screen.queryByRole("link")).toBeNull()
  expect(jobs.at(-1)!.postMessage).toHaveBeenCalledWith({ file, bounce: true })
  finish(result)
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "demo-boomerang.gif"
  )
  expect(screen.getByRole("status").textContent).toContain(m.loop)
})
test("allows choosing a mode first and handles failures without a stale download", () => {
  const pick = setup()
  click(m.bounce)
  pick()
  finish({ kind: "invalid" })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  pick()
  finish({ kind: "limit" })
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  pick()
  act(() => jobs.at(-1)!.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  vi.stubGlobal("Worker", undefined)
  click(m.retry)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
