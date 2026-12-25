import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import GifResizer from "./client"
import type { Reply } from "@workspace/raster-image/gif-transform"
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
const source = {
  kind: "source",
  info: { width: 320, height: 200, count: 10 },
  poster: file,
} as const
function setup() {
  vi.stubGlobal("Worker", Job)
  HTMLElement.prototype.scrollIntoView = vi.fn()
  vi.stubGlobal(
    "URL",
    class extends URL {
      static override createObjectURL = () => "blob:local"
      static override revokeObjectURL = vi.fn()
    }
  )
  const { container } = render(<GifResizer lang="en" messages={m} />)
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
test("cancels work, discards stale replies and retains valid input on failed replacement", () => {
  const pick = setup()
  pick()
  const first = jobs.at(-1)!
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalledOnce()
  pick()
  act(() => first.onmessage({ data: source }))
  expect(screen.queryByText(m.width)).toBeNull()
  finish(source)
  pick()
  finish({ kind: "invalid" })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click("75%")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByLabelText(m.height)).toHaveProperty("value", "150")
  click(m.resize)
  expect(jobs.at(-1)!.postMessage).toHaveBeenCalledWith({
    file,
    size: { width: 240, height: 150 },
  })
  act(() => jobs.at(-1)!.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  vi.stubGlobal("Worker", undefined)
  pick()
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
test("updates dimensions and invalidates the previous download when settings change", () => {
  const pick = setup()
  pick()
  finish(source)
  expect(screen.getByLabelText(m.width)).toHaveProperty("value", "160")
  click(m.resize)
  finish({ kind: "result", poster: file, animation: file })
  click("50%")
  expect(screen.getByRole("link").getAttribute("download")).toBe(
    "demo-resized.gif"
  )
  fireEvent.change(screen.getByLabelText(m.height), {
    target: { value: "200" },
  })
  expect(screen.getByText(m.same)).toBeTruthy()
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.change(screen.getByLabelText(m.width), { target: { value: "0" } })
  expect(screen.getByText(m.size)).toBeTruthy()
})
