// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./types"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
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
function setup(filename = "Report.IPYNB") {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], filename)] },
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
test("downloads a separate notebook and clears prior results on replacement", () => {
  const pick = setup()
  pick()
  const blob = new Blob(["{}"])
  TestWorker.latest.respond({ blob, widgets: true, counts: 2, outputs: 5 })
  screen.getByText(m.widgets)
  screen.getByText(m.warning)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(blob, "Report-cleared.ipynb")
  pick()
  expect(screen.queryByText(m.download)).toBeNull()
  TestWorker.latest.respond("empty")
  screen.getByText(m.empty)
  screen.getByText(m.warning)
  expect(screen.queryByText(m.download)).toBeNull()
  pick()
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
  expect(screen.queryByText(m.warning)).toBeNull()
})
test("cancels a running task and ignores late results", () => {
  setup()()
  click(m.cancel)
  expect(TestWorker.latest.terminate).toHaveBeenCalledOnce()
  TestWorker.latest.respond("limit")
  screen.getByText(m.hint)
  expect(screen.queryByRole("alert")).toBeNull()
})
