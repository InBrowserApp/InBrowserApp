import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { hasSingleVideoTrack } from "@workspace/local-media/preview"
import VideoPixelation from "./client"
import { pixelateVideo, readFrame } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ pixelateVideo: vi.fn(), readFrame: vi.fn() }))
vi.mock("@workspace/local-media/preview", () => ({
  hasSingleVideoTrack: vi.fn(),
}))
const encode = vi.mocked(pixelateVideo)
const still = vi.mocked(readFrame)
const single = vi.mocked(hasSingleVideoTrack)
const file = new File(["video"], "settings.mp4", { type: "video/mp4" })
const blob = new Blob(["result"], { type: "video/mp4" })
const drawing = { imageSmoothingEnabled: true, drawImage: vi.fn() }

beforeEach(() => {
  vi.resetAllMocks()
  encode.mockResolvedValue(blob)
  single.mockResolvedValue(true)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    drawing as unknown as CanvasRenderingContext2D
  )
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
    <VideoPixelation language="en" messages={messages} />
  )
  const input = container.querySelector('input[type="file"]')!
  return (next = file) => {
    fireEvent.change(input, { target: { files: [next] } })
    return container.querySelector("video[aria-hidden]") as HTMLVideoElement
  }
}

function nativeFrame(video: HTMLVideoElement) {
  Object.defineProperties(video, {
    videoWidth: { value: 640 },
    videoHeight: { value: 360 },
    duration: { value: 3 },
  })
  fireEvent.loadedData(video)
}

const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))

it("lets the user move the mosaic, adjust blocks, scrub, and download", async () => {
  const pick = setup()
  const player = pick()
  expect(screen.getByRole("status").textContent).toBe(messages.loading)
  nativeFrame(player)
  expect(await screen.findByRole("img", { name: messages.frame })).toBeTruthy()
  await waitFor(() =>
    expect(drawing.drawImage).toHaveBeenCalledWith(player, 0, 0, 640, 360)
  )
  const area = screen.getByLabelText(messages.area)
  fireEvent.keyDown(area, { key: "ArrowLeft", ctrlKey: true, metaKey: true })
  fireEvent.keyDown(area, { key: "ArrowLeft", ctrlKey: true, metaKey: true })
  const block = screen.getByLabelText(messages.blockSize) as HTMLSelectElement
  fireEvent.change(block, { target: { value: "64" } })
  fireEvent.change(screen.getByRole("slider", { name: messages.time }), {
    target: { value: "2" },
  })
  expect(player.currentTime).toBe(2)
  fireEvent.seeked(player)
  expect(screen.getByText("2 / 3 s")).toBeTruthy()
  click(messages.export)
  const link = await screen.findByRole("link", { name: messages.download })
  expect(link.getAttribute("download")).toBe("settings-pixelated.mp4")
  expect(encode).toHaveBeenCalledWith(
    file,
    { width: 640, height: 360 },
    expect.objectContaining({ x: expect.any(Number) }),
    64,
    expect.any(AbortSignal),
    []
  )
  expect(encode.mock.calls[0]![2].x).toBe(0)
  fireEvent.keyDown(area, { key: "ArrowLeft" })
  expect(screen.getByRole("link", { name: messages.download })).toBe(link)
  fireEvent.change(block, { target: { value: "32" } })
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
})

it("falls back to a still frame and reports unreadable video", async () => {
  const pick = setup()
  still.mockResolvedValueOnce({ size: { width: 360, height: 640 }, blob })
  vi.stubGlobal(
    "Image",
    class {
      src = ""
      decode = vi.fn(async () => {})
    }
  )
  const player = pick()
  single.mockResolvedValueOnce(false)
  nativeFrame(player)
  expect(await screen.findByRole("img", { name: messages.frame })).toBeTruthy()
  expect(screen.queryByRole("slider")).toBeNull()
  expect(still).toHaveBeenCalledOnce()
  still.mockRejectedValueOnce(new Error("Invalid file"))
  fireEvent.error(pick(new File([], "bad.mov")))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.sourceError
  )
})

it("cancels a late worker result and reports export failure", async () => {
  const pick = setup()
  nativeFrame(pick())
  await screen.findByRole("img", { name: messages.frame })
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
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
})

it("records a moved position, jumps back to an anchor, and exports the track", async () => {
  const player = setup()()
  let present!: VideoFrameRequestCallback
  Object.defineProperties(player, {
    requestVideoFrameCallback: {
      value: (callback: VideoFrameRequestCallback) => {
        present = callback
        return 1
      },
    },
    cancelVideoFrameCallback: { value: vi.fn() },
  })
  const showFrame = (mediaTime: number) =>
    act(() => present(0, { mediaTime } as VideoFrameCallbackMetadata))
  nativeFrame(player)
  await screen.findByRole("img", { name: messages.frame })
  click(messages.addKeyframe)
  fireEvent.change(screen.getByRole("slider", { name: messages.time }), {
    target: { value: "3" },
  })
  fireEvent.seeked(player)
  showFrame(2)
  fireEvent.keyDown(screen.getByLabelText(messages.area), { key: "ArrowRight" })
  expect(screen.getByRole("button", { name: "Keyframe at 2 s" })).toBeTruthy()
  click("Keyframe at 0 s")
  expect(player.currentTime).toBe(0)
  fireEvent.seeked(player)
  showFrame(0)
  click(messages.export)
  await screen.findByRole("link", { name: messages.download })
  expect(encode.mock.calls[0]![5]).toEqual([
    { time: 0, x: 25, y: 30 },
    { time: 2, x: expect.any(Number), y: 30 },
  ])
  expect(encode.mock.calls[0]![5]![1]!.x).toBeGreaterThan(25)
  click(messages.removeKeyframe)
  expect(screen.queryByRole("button", { name: "Keyframe at 0 s" })).toBeNull()
})
