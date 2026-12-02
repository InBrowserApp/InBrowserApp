import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import VideoCropper from "./client"
import { exportCrop, hasSingleVideoTrack, readFallbackFrame } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({
  exportCrop: vi.fn(),
  hasSingleVideoTrack: vi.fn(),
  readFallbackFrame: vi.fn(),
}))
const encode = vi.mocked(exportCrop)
const fallback = vi.mocked(readFallbackFrame)
const singleTrack = vi.mocked(hasSingleVideoTrack)
const file = new File(["video"], "clip.mov", { type: "video/quicktime" })
const blob = new Blob(["result"], { type: "video/mp4" })
const drawing = {
  resetTransform: vi.fn(),
  clearRect: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  drawImage: vi.fn(),
}

beforeEach(() => {
  vi.resetAllMocks()
  encode.mockResolvedValue(blob)
  singleTrack.mockResolvedValue(true)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    drawing as unknown as CanvasRenderingContext2D
  )
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:video")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 640, 360)
  )
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(
    <VideoCropper language="en" messages={messages} />
  )
  const input = container.querySelector('input[type="file"]')!
  return {
    pick(next = file) {
      fireEvent.change(input, { target: { files: [next] } })
      return container.querySelector("video[aria-hidden]") as HTMLVideoElement
    },
  }
}

function nativeFrame(video: HTMLVideoElement, duration = 3) {
  Object.defineProperties(video, {
    videoWidth: { value: 640 },
    videoHeight: { value: 360 },
    duration: { value: duration },
  })
  fireEvent.loadedData(video)
}

const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))

it("previews, scrubs, moves the crop, rotates it, and exports with the selected dimensions", async () => {
  const { pick } = setup()
  expect(screen.getByRole("button", { name: messages.chooseFile })).toBeTruthy()
  const video = pick()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  nativeFrame(video)
  fireEvent.loadedData(video)
  expect(
    await screen.findByRole("img", { name: messages.preview })
  ).toBeTruthy()
  await waitFor(() =>
    expect(drawing.drawImage).toHaveBeenCalledWith(video, -320, -180, 640, 360)
  )
  const time = screen.getByRole("slider", { name: messages.frame })
  fireEvent.change(time, { target: { value: "2" } })
  expect(video.currentTime).toBe(2)
  fireEvent.seeked(video)
  expect(screen.getByText("2 / 3 s")).toBeTruthy()
  click(messages.rotateLeft)
  expect(screen.getByText("360 × 640 px")).toBeTruthy()
  const ratio = screen.getByLabelText(messages.aspect)
  fireEvent.change(ratio, { target: { value: "1:1" } })
  click(messages.rotateRight)
  fireEvent.keyDown(screen.getByLabelText(messages.cropArea), {
    key: "ArrowLeft",
  })
  expect(screen.getByText("360 × 360 px")).toBeTruthy()
  click(messages.export)
  const download = await screen.findByRole("link", { name: messages.download })
  expect(download.getAttribute("download")).toBe("clip-cropped.mp4")
  expect(encode).toHaveBeenCalledWith(
    file,
    { width: 640, height: 360 },
    0,
    expect.objectContaining({ unit: "%" }),
    expect.any(AbortSignal)
  )
  fireEvent.change(ratio, { target: { value: "original" } })
  click(messages.rotateRight)
  expect(screen.getByText("360 × 640 px")).toBeTruthy()
  click(messages.reset)
  expect(screen.getByText("640 × 360 px")).toBeTruthy()
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})

it("cancels an export, shows a retryable error, and clears the workspace on replacement", async () => {
  const { pick } = setup()
  nativeFrame(pick(), Infinity)
  await screen.findByRole("img", { name: messages.preview })
  expect(screen.queryByRole("slider")).toBeNull()
  let finish!: (result: Blob) => void
  encode.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = resolve
      })
  )
  click(messages.export)
  await waitFor(() => expect(encode).toHaveBeenCalledOnce())
  click(messages.cancel)
  expect(encode.mock.calls[0]![4].aborted).toBe(true)
  await act(async () => finish(blob))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  encode.mockRejectedValueOnce(new Error("Export failed"))
  click(messages.export)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.exportError
  )
  pick(new File([], "next.mp4"))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.queryByRole("img", { name: messages.preview })).toBeNull()
})

it("uses the selected track's still image for multitrack video and reports a bad source", async () => {
  const { pick } = setup()
  fallback.mockResolvedValueOnce({ size: { width: 360, height: 640 }, blob })
  class StillImage {
    src = ""
    decode = vi.fn(async () => {})
  }
  vi.stubGlobal("Image", StillImage)
  const unsupported = pick()
  singleTrack.mockResolvedValueOnce(false)
  nativeFrame(unsupported)
  fireEvent.loadedData(unsupported)
  expect(await screen.findByText("360 × 640 px")).toBeTruthy()
  expect(fallback).toHaveBeenCalledOnce()
  expect(screen.queryByRole("slider")).toBeNull()
  fallback.mockRejectedValueOnce(new Error("Bad input"))
  fireEvent.error(pick(new File([], "invalid.mov")))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
})
