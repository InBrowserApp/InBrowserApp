// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Result } from "./extract"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
type Reply = Result | Blob | null

class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  onmessageerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  respond(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], "test.pdf")] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("cancels work, ignores stale replies and distinguishes empty documents from errors", () => {
  const pick = setup()
  pick()
  const first = TestWorker.latest
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalled()
  pick()
  first.respond("locked")
  expect(screen.getByText(m.busy)).toBeTruthy()
  TestWorker.latest.respond({ files: [], skipped: 0 })
  expect(screen.getByText(m.empty)).toBeTruthy()
  pick()
  TestWorker.latest.respond("locked")
  expect(screen.getByRole("alert").textContent).toBe(m.locked)
  pick()
  act(() => TestWorker.latest.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})
test("offers individual files, reports skipped fonts and retries ZIP downloads", () => {
  const pick = setup()
  const file = new File(["abc"], "1-ABCDEF+Example.ttf")
  pick()
  TestWorker.latest.respond({ files: [{ file, subset: true }], skipped: 0 })
  expect(screen.queryByText(m.all)).toBeNull()
  click(m.download + " " + file.name)
  expect(downloadBlob).toHaveBeenCalledWith(file, file.name)
  pick()
  const files = [
    { file, subset: true },
    { file: new File(["def"], "2-ABCDEF+.otf"), subset: false },
  ]
  TestWorker.latest.respond({ files, skipped: 1 })
  expect(screen.getByText(m.skipped.replace("{n}", "1"))).toBeTruthy()
  expect(screen.getAllByText(/Subset prefix/)).toHaveLength(1)
  click(m.all)
  expect(screen.getByText(m.zipping)).toBeTruthy()
  TestWorker.latest.respond(null)
  expect(screen.getByText(m.zipError)).toBeTruthy()
  click(m.all)
  act(() => TestWorker.latest.onerror())
  click(m.all)
  const zip = new Blob(["zip"])
  TestWorker.latest.respond(zip)
  expect(downloadBlob).toHaveBeenCalledWith(zip, "fonts.zip")
})
