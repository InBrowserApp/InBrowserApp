import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import type { Reply, Request } from "./convert"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  postMessage = vi.fn<(data: Request) => void>()
  terminate = vi.fn()
  onmessage!: (e: { data: Reply }) => void
  onerror!: () => void
  reply(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
const info = {
  kind: "info",
  width: 321,
  height: 181,
  count: 4,
  poster: new Blob(["poster"]),
  format: "gif",
} as const
const done = {
  kind: "done",
  width: 322,
  height: 182,
  video: new Blob(["mp4"]),
  duration: 2.49,
} as const
const file = new File(["GIF"], "test.motion.GIF")
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client messages={m} lang="en" />)
  const pick = (source = file) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [source] },
    })
  pick()
  return pick
}
test("sets total plays and background, previews the MP4 and invalidates old downloads", () => {
  const pick = setup()
  TestWorker.latest.reply(info)
  screen.getByText("GIF · 321 × 181")
  const settings = screen.getByRole("combobox")
  fireEvent.change(settings, { target: { value: "3" } })
  fireEvent.change(screen.getByLabelText(m.background), {
    target: { value: "#8899dd" },
  })
  click(m.convert)
  expect(TestWorker.latest.postMessage).toHaveBeenCalledWith({
    file,
    settings: { plays: 3, background: "#8899dd" },
  })
  TestWorker.latest.reply({ kind: "progress", value: 40 })
  expect(screen.getByRole("progressbar")).toHaveProperty("value", 40)
  TestWorker.latest.reply(done)
  screen.getByText("MP4 · 322 × 182")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(done.video, "test.motion.mp4")
  fireEvent.change(settings, { target: { value: "2" } })
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.convert)
  TestWorker.latest.reply(done)
  pick(new File(["PNG"], "still.png"))
  TestWorker.latest.reply({ kind: "error", message: "invalid" })
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.download)).toBeNull()
  expect(screen.queryByLabelText(m.result)).toBeNull()
})
test("cancels during inspection or encoding, ignoring late worker errors and responses", () => {
  const pick = setup()
  const first = TestWorker.latest
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalledOnce()
  pick()
  first.reply(info)
  act(() => first.onerror())
  screen.getByText(m.opening)
  TestWorker.latest.reply(info)
  click(m.convert)
  const active = TestWorker.latest
  click(m.cancel)
  expect(active.terminate).toHaveBeenCalledOnce()
  active.reply(done)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.convert)
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
  click(m.convert)
  TestWorker.latest.reply(done)
  screen.getByText(m.download)
})
test("shows a recoverable error when a worker cannot be created", () => {
  const pick = setup()
  vi.stubGlobal("Worker", undefined)
  pick()
  screen.getByText(m.unsupported)
})
