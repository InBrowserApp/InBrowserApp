import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import FrameExtractor from "./client"
import messages from "./messages/en.json"
import type { FrameResult, Request, Response } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static current: TestWorker
  onmessage: ((event: { data: Response }) => void) | null = null
  postMessage = vi.fn<(request: Request) => void>()
  terminate = vi.fn()
  constructor() {
    Object.assign(TestWorker, { current: this })
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal("Worker", TestWorker)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const source = new File(["animation"], "preview.apng", { type: "image/apng" })
const png = new Blob(["png"], { type: "image/png" })
const frame = (index = 0): FrameResult => ({
  kind: "frame",
  count: 3,
  index,
  delay: 120,
  width: 80,
  height: 60,
  format: "apng",
  blob: png,
})
const button = (name: string) => screen.getByRole("button", { name })
const reply = (data: Response) =>
  act(() => TestWorker.current.onmessage?.({ data }))

function setup() {
  const view = render(<FrameExtractor messages={messages} lang="en" />)
  const input =
    view.container.querySelector<HTMLInputElement>("input[type=file]")!
  return {
    pick: (file = source) =>
      fireEvent.change(input, { target: { files: [file] } }),
  }
}

it("opens an animation, navigates to the next frame and saves a numbered PNG", () => {
  const { pick } = setup()
  pick()
  expect(TestWorker.current.postMessage).toHaveBeenCalledWith({
    file: source,
    action: "frame",
    index: 0,
  })
  reply(frame())
  expect(screen.getByText("Frame 1 of 3")).toBeTruthy()
  fireEvent.click(button(messages.next))
  expect(TestWorker.current.postMessage).toHaveBeenCalledWith({
    file: source,
    action: "frame",
    index: 1,
  })
  reply(frame(1))
  expect(screen.getByText("Frame 2 of 3")).toBeTruthy()
  fireEvent.click(button(messages.downloadFrame))
  expect(downloadBlob).toHaveBeenCalledWith(png, "preview-frame-002.png")
})

it("shows real ZIP progress and lets the user cancel or download all frames", () => {
  setup().pick()
  reply(frame())
  fireEvent.click(button(messages.downloadZip))
  expect(TestWorker.current.postMessage).toHaveBeenCalledWith({
    file: source,
    action: "zip",
  })
  reply({ kind: "progress", done: 2, total: 3 })
  expect(screen.getByText("Preparing ZIP: 2 of 3 frames")).toBeTruthy()
  fireEvent.click(button(messages.cancel))
  expect(TestWorker.current.terminate).toHaveBeenCalledOnce()
  fireEvent.click(button(messages.downloadZip))
  const zip = new Blob(["ZIP"], { type: "application/zip" })
  reply({ kind: "zip", blob: zip })
  expect(downloadBlob).toHaveBeenCalledWith(zip, "preview-frames.zip")
})

it("keeps the previous animation after a failed replacement", () => {
  const { pick } = setup()
  pick()
  reply(frame())
  pick(new File(["invalid"], "broken.png"))
  reply({ kind: "invalid" })
  expect(screen.getByText(messages.invalid)).toBeTruthy()
  expect(screen.getByText("preview.apng")).toBeTruthy()
})
