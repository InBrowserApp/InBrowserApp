import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { openVideo, type Video, type Captions } from "./media"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("./media", () => ({ openVideo: vi.fn() }))
const open = vi.mocked(openVideo)
const extract = vi.fn<Video["extract"]>()
const captions = { srt: "first", vtt: "WEBVTT one", count: 8 }
const tracks = [
  { index: 2, number: 1, language: "eng", title: "CC" },
  { index: 5, number: 2, language: "zho" },
]
const clip = { tracks, partial: true, extract }
beforeEach(() => {
  vi.resetAllMocks()
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:captions")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  open.mockResolvedValue(clip)
  extract.mockResolvedValue(captions)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup(lang = "en") {
  const { container } = render(<Client lang={lang} messages={m} />)
  return (name = "lesson.mp4") =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File(["test"], name)] },
    })
}
const click = (label: string) =>
  fireEvent.click(screen.getByRole("button", { name: label }))
it("automatically extracts the first track and changes formats without rereading the video", async () => {
  setup()()
  expect(screen.getByText(m.loading)).toBeTruthy()
  expect(await screen.findByRole("textbox")).toHaveProperty("value", "first")
  expect(screen.getByText(m.partial)).toBeTruthy()
  expect(screen.getByRole("combobox").textContent).toContain(
    "Track 1 · English · CC"
  )
  expect(screen.getByRole("link", { name: "Download SRT" })).toHaveProperty(
    "download",
    "lesson-eng-1.srt"
  )
  fireEvent.click(screen.getByText("WebVTT"))
  expect(screen.getByRole("textbox")).toHaveProperty("value", "WEBVTT one")
  expect(screen.getByRole("link", { name: "Download WebVTT" })).toHaveProperty(
    "download",
    "lesson-eng-1.vtt"
  )
  expect(extract).toHaveBeenCalledTimes(1)
  extract.mockResolvedValue({ ...captions, vtt: "WEBVTT 二" })
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" })
  const options = await screen.findAllByRole("option")
  fireEvent.click(options[1]!)
  expect(await screen.findByDisplayValue("WEBVTT 二")).toBeTruthy()
  expect(extract).toHaveBeenLastCalledWith(tracks[1])
  expect(await screen.findByRole("link")).toHaveProperty(
    "download",
    "lesson-zho-2.vtt"
  )
  expect(URL.revokeObjectURL).toHaveBeenCalled()
})
it("offers speech recognition when there is no text track, and retries after a reader error", async () => {
  const upload = setup("zh-CN")
  open
    .mockResolvedValueOnce("empty")
    .mockResolvedValueOnce("unsupported")
    .mockResolvedValueOnce("invalid")
    .mockRejectedValueOnce(Error("engine"))
  upload()
  expect(await screen.findByText(m.empty)).toBeTruthy()
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    "/zh-CN/tools/video-subtitle-generator/"
  )
  upload()
  expect(await screen.findByText(m.unsupported)).toBeTruthy()
  upload()
  expect(await screen.findByText(m.invalid)).toBeTruthy()
  click(m.retry)
  expect(await screen.findByText(m.engine)).toBeTruthy()
  click(m.retry)
  expect(await screen.findByRole("textbox")).toBeTruthy()
})
it("retries a failed single track and uses a matching sidecar name", async () => {
  open.mockResolvedValueOnce({
    tracks: [{ number: 1, index: 3 }],
    partial: false,
    extract,
  })
  extract.mockRejectedValueOnce(new Error("failed"))
  setup()("video.2026.MOV")
  expect(await screen.findByText(m.failed)).toBeTruthy()
  expect(screen.queryByRole("link")).toBeNull()
  click(m.retry)
  expect(await screen.findByRole("link")).toHaveProperty(
    "download",
    "video.2026.srt"
  )
  expect(screen.queryByRole("combobox")).toBeNull()
  expect(open).toHaveBeenCalledTimes(1)
})
it("cancels stale sessions on replacement and releases the current session on cancel", async () => {
  let finish!: (output: Captions) => void
  extract.mockReturnValueOnce(
    new Promise<Captions>((resolve) => {
      finish = resolve
    })
  )
  const upload = setup()
  upload()
  expect(await screen.findByText(m.working)).toBeTruthy()
  const signal = open.mock.calls[0]![1]
  upload("other.mp4")
  expect(signal.aborted).toBe(true)
  await screen.findByRole("textbox")
  await act(async () => finish({ ...captions, srt: "stale" }))
  expect(screen.getByRole("textbox")).toHaveProperty("value", "first")
  open.mockResolvedValueOnce("empty")
  upload()
  click(m.cancel)
  await waitFor(() => expect(screen.queryByRole("status")).toBeNull())
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
  expect(screen.queryByRole("link")).toBeNull()
})
