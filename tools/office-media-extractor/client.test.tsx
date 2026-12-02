import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class TestWorker {
  static instances: TestWorker[] = []
  onmessage?: (event: MessageEvent<Reply>) => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    TestWorker.instances.push(this)
  }

  send(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

afterEach(() => {
  cleanup()
  TestWorker.instances = []
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

function open() {
  vi.stubGlobal("Worker", TestWorker)
  const view = render(<Client messages={messages} lang="en" />)
  const input = view.container.querySelector("input[type=file]")!
  return {
    ...view,
    select(name: string) {
      const file = new File(["sample"], name)
      fireEvent.change(input, { target: { files: [file] } })
      const current = TestWorker.instances.at(-1)!
      expect(current.postMessage).toHaveBeenCalledWith({
        kind: "extract",
        file,
      })
      return current
    },
  }
}

it("discards a ZIP result when the user changes the source", () => {
  const { select } = open()
  const first = select("First.pptx")
  const clip = new File(["video"], "clip.mp4", { type: "video/mp4" })
  first.send({ kind: "media", media: [{ kind: "video", file: clip }] })
  fireEvent.click(screen.getByRole("button", { name: messages.downloadAll }))
  const zip = TestWorker.instances[1]!
  expect(zip.postMessage).toHaveBeenCalledWith({ kind: "zip", files: [clip] })
  const second = select("Second.docx")
  expect(zip.terminate).toHaveBeenCalledOnce()
  zip.send({ kind: "archive", archive: new Blob() })
  expect(downloadBlob).not.toHaveBeenCalled()
  expect(screen.queryByText("clip.mp4")).toBeNull()
  second.send({ kind: "media", media: [] })
  expect(screen.getByRole("status").textContent).toBe(messages.noMedia)
})

it("keeps individual media available if the ZIP cannot be made", () => {
  const { select } = open()
  const first = select("First.pptx")
  const clip = new File(["audio"], "voice.mp3", { type: "audio/mpeg" })
  first.send({ kind: "media", media: [{ kind: "audio", file: clip }] })
  fireEvent.click(screen.getByRole("button", { name: messages.downloadAll }))
  TestWorker.instances[1]!.send({ kind: "error" })
  expect(screen.getByRole("alert").textContent).toBe(messages.zipFailed)
  fireEvent.click(screen.getByRole("button", { name: /Download.*voice\.mp3/ }))
  expect(downloadBlob).toHaveBeenCalledWith(clip, "voice.mp3")
})

it("announces ZIP progress and downloads the named archive once", () => {
  const { select } = open()
  const first = select("Demo.PPTX")
  const clip = new File([new Uint8Array(1536)], "clip.mp4", {
    type: "video/mp4",
  })
  first.send({ kind: "media", media: [{ kind: "video", file: clip }] })
  expect(screen.getByText("1.5 KiB")).toBeTruthy()

  const download = screen.getByRole("button", { name: messages.downloadAll })
  download.focus()
  fireEvent.click(download)
  fireEvent.click(download)
  expect(TestWorker.instances).toHaveLength(2)
  expect(screen.getByRole("status").textContent).toBe(messages.preparingZip)
  expect(download.getAttribute("aria-disabled")).toBe("true")
  expect(document.activeElement).toBe(download)

  const archive = new Blob(["zip"])
  TestWorker.instances[1]!.send({ kind: "archive", archive })
  expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
    archive,
    "Demo-media.zip"
  )
  expect(download.getAttribute("aria-disabled")).toBeNull()
})
