import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import ApngCompressor from "./client"
import messages from "./messages/en.json"
import type { Reply, Request } from "./worker"

const { downloadBlob } = vi.hoisted(() => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))

class BrowserWorker {
  static latest: BrowserWorker
  onmessage: ((event: { data: Reply }) => void) | undefined
  onerror: (() => void) | undefined
  postMessage = vi.fn<(request: Request) => void>()
  terminate = vi.fn()

  constructor() {
    BrowserWorker.latest = this
  }

  reply(data: Reply) {
    act(() => this.onmessage?.({ data }))
  }
}

const passingSticker = {
  width: 320,
  height: 240,
  count: 10,
  plays: 4,
  seconds: 1,
  colorType: 6,
  transparent: true,
  moves: true,
  poster: new Blob(),
}

beforeEach(() => {
  vi.stubGlobal("Worker", BrowserWorker)
  downloadBlob.mockClear()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(
    <ApngCompressor
      lang="en"
      guide="https://creator.line.me/"
      messages={messages}
    />
  )
  const picker = container.querySelector("input")!
  return (file: File) => {
    fireEvent.change(picker, { target: { files: [file] } })
    return BrowserWorker.latest
  }
}

it("checks the input and then evaluates the smaller PNG being downloaded", () => {
  const choose = setup()
  const file = new File([new Uint8Array(1_200_000)], "sticker.apng")
  const inspector = choose(file)
  expect(inspector.postMessage).toHaveBeenCalledWith({
    action: "inspect",
    file,
  })
  inspector.reply({ kind: "inspected", info: passingSticker })
  expect(screen.getByText(messages.fileSizeRule)).toBeTruthy()
  expect(screen.getByText(messages.extensionRule)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: messages.play }))
  fireEvent.click(screen.getByRole("button", { name: messages.showFirstFrame }))
  fireEvent.click(screen.getByRole("button", { name: messages.compress }))
  const compressor = BrowserWorker.latest
  expect(compressor.postMessage).toHaveBeenCalledWith({
    action: "compress",
    file,
  })
  const blob = new Blob(["result"])
  compressor.reply({ kind: "compressed", blob })
  expect(screen.getByText(messages.checksPassed)).toBeTruthy()
  expect(screen.queryByText(messages.extensionRule)).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(blob, "sticker-compressed.png")
})

it("keeps a valid input through a failed replacement, cancellation, and no savings", () => {
  const choose = setup()
  const file = new File(["original"], "keep.png")
  const inspector = choose(file)
  inspector.reply({ kind: "inspected", info: passingSticker })
  choose(new File(["bad"], "broken.gif")).reply({ kind: "failed" })
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)
  expect(screen.getByText(file.name)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: messages.compress }))
  const cancelled = BrowserWorker.latest
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(cancelled.terminate).toHaveBeenCalled()
  cancelled.reply({ kind: "compressed", blob: new Blob() })
  expect(screen.queryByText(messages.outputSize)).toBeNull()

  fireEvent.click(screen.getByRole("button", { name: messages.compress }))
  act(() => BrowserWorker.latest.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)

  fireEvent.click(screen.getByRole("button", { name: messages.compress }))
  BrowserWorker.latest.reply({ kind: "compressed", blob: null })
  expect(screen.getByText(messages.noReduction)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.downloadCopy }))
  expect(downloadBlob).toHaveBeenCalledWith(file, "keep.png")
})
