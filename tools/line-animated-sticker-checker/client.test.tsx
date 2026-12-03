import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import LineStickerChecker from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./worker"

class BrowserWorker {
  static latest: BrowserWorker
  onmessage: ((event: { data: Reply }) => void) | undefined
  onerror: (() => void) | undefined
  postMessage = vi.fn<(file: File) => void>()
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
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(
    <LineStickerChecker
      lang="en"
      guide="https://creator.line.me/"
      compressorPath="/tools/apng-compressor/"
      messages={messages}
    />
  )
  const picker = container.querySelector("input")!
  return (file: File) => {
    fireEvent.change(picker, { target: { files: [file] } })
    return BrowserWorker.latest
  }
}

it("checks the selected file's original size and extension", () => {
  const pick = setup()
  const large = new File([new Uint8Array(1_200_000)], "sticker.apng")
  const worker = pick(large)
  expect(worker.postMessage).toHaveBeenCalledWith(large)
  worker.reply(passingSticker)
  expect(screen.getByText(messages.fileSizeRule)).toBeTruthy()
  expect(screen.getByText(messages.extensionRule)).toBeTruthy()
  expect(
    screen
      .getByRole("link", { name: messages.compressorLink })
      .getAttribute("href")
  ).toBe("/tools/apng-compressor/")
  expect(screen.getByText(messages.checksFailed)).toBeTruthy()

  pick(new File(["abc"], "sticker.png")).reply(passingSticker)
  expect(screen.getByText(messages.checksPassed)).toBeTruthy()
  expect(
    screen.queryByRole("link", { name: messages.compressorLink })
  ).toBeNull()
})

it("keeps the previous report when a replacement cannot be checked", () => {
  const pick = setup()
  pick(new File(["valid"], "sticker.png")).reply(passingSticker)
  const stale = pick(new File(["bad"], "broken.gif"))
  const current = pick(new File(["bad"], "broken.png"))
  expect(stale.terminate).toHaveBeenCalled()
  current.reply(null)
  stale.reply(passingSticker)
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)
  expect(screen.getByText("sticker.png")).toBeTruthy()
  expect(screen.getByText(messages.checksPassed)).toBeTruthy()
})
