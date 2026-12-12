import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { beforeEach, afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { getDuration, burnCaptions } from "./media"
import { drawCaption } from "./draw"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./media", () => ({ getDuration: vi.fn(), burnCaptions: vi.fn() }))
vi.mock("./draw", () => ({ drawCaption: vi.fn() }))
let inputs: NodeListOf<HTMLInputElement>
const file = new File(["video"], "test.mp4")
const text = "1\n00:00:01,001 --> 00:00:02,002\nHello"
const output = { name: "test-captioned.mp4", blob: new Blob(["rendered"]) }
beforeEach(() => {
  vi.mocked(getDuration).mockResolvedValue(3)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:preview")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    clearRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<Client lang="en" messages={m} />)
  inputs = container.querySelectorAll('input[type="file"]')
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.resetAllMocks()
})
function button(name: string) {
  return screen.getByRole("button", { name })
}
function subtitles(data: string) {
  fireEvent.change(inputs[1]!, {
    target: { files: [new File([data], "test.srt")] },
  })
}
async function playVideo(width = 640) {
  fireEvent.change(inputs[0]!, { target: { files: [file] } })
  const player = await screen.findByLabelText<HTMLVideoElement>(m.preview)
  Object.defineProperties(player, {
    videoWidth: { value: width },
    videoHeight: { value: 360 },
  })
  fireEvent.loadedMetadata(player)
  return player
}
async function ready() {
  subtitles(text)
  const player = await playVideo()
  await screen.findByRole("button", { name: m.export })
  return player
}

test("seeks to the first cue and updates the preview during scrubbing and playback", async () => {
  const player = await ready()
  expect(player.currentTime).toBe(1.001)
  fireEvent.seeked(player)
  expect(drawCaption).toHaveBeenCalledWith(expect.anything(), "Hello", {
    size: "medium",
    position: "bottom",
  })
  player.currentTime = 2.6
  fireEvent.timeUpdate(player)
  fireEvent.click(button(m.first))
  expect(player.currentTime).toBe(1.001)
  fireEvent.click(button(m.mute))
  fireEvent.volumeChange(player)
  expect(button(m.unmute)).toBeTruthy()
  fireEvent.click(button(m.unmute))
  fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" })
  vi.spyOn(player, "play").mockImplementation(async () => {
    Object.defineProperty(player, "paused", {
      value: false,
      configurable: true,
    })
    fireEvent.play(player)
  })
  fireEvent.click(button(m.play))
  const pause = vi.spyOn(player, "pause")
  fireEvent.click(button(m.pause))
  expect(pause).toHaveBeenCalledOnce()
})

test("exports the selected style and discards the result after a change", async () => {
  await ready()
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "large" },
  })
  vi.mocked(burnCaptions).mockImplementation(
    async (_, __, ___, signal, progress) => {
      signal.throwIfAborted()
      progress(0.5)
      return output
    }
  )
  fireEvent.click(button(m.export))
  fireEvent.click(await screen.findByRole("button", { name: m.download }))
  expect(vi.mocked(burnCaptions).mock.calls[0]![2]).toEqual({
    size: "large",
    position: "bottom",
  })
  expect(downloadBlob).toHaveBeenCalledWith(output.blob, output.name)
  fireEvent.change(screen.getAllByRole("combobox")[1]!, {
    target: { value: "top" },
  })
  expect(screen.queryByText(m.download)).toBeNull()
  vi.mocked(burnCaptions).mockRejectedValueOnce(new Error("unsupported"))
  fireEvent.click(button(m.export))
  expect(await screen.findByText(m.failed)).toBeTruthy()
})

test("cancels a pending export and ignores a late result", async () => {
  await ready()
  let resolve!: (value: typeof output) => void
  const task = new Promise<typeof output>((done) => {
    resolve = done
  })
  vi.mocked(burnCaptions).mockReturnValue(task)
  fireEvent.click(button(m.export))
  await waitFor(() => expect(burnCaptions).toHaveBeenCalled())
  fireEvent.click(button(m.cancel))
  expect(vi.mocked(burnCaptions).mock.calls[0]![3].aborted).toBe(true)
  await act(async () => {
    resolve(output)
    await task
  })
  expect(button(m.export)).toBeTruthy()
  expect(screen.queryByText(m.download)).toBeNull()
})

test("recovers from bad subtitles, out-of-range cues and missing video frames", async () => {
  subtitles("not captions")
  expect(await screen.findByText(m.subtitleError)).toBeTruthy()
  subtitles("1\n00:01:00,000 --> 00:01:01,000\nOutside")
  await playVideo()
  expect(await screen.findByText(m.outside)).toBeTruthy()
  await playVideo(0)
  expect(await screen.findByText(m.videoError)).toBeTruthy()
  const video = await ready()
  fireEvent.error(video)
  expect(await screen.findByText(m.videoError)).toBeTruthy()
})

test("reports playback failure when a browser cannot play the file", async () => {
  const player = await ready()
  vi.spyOn(player, "play").mockRejectedValue(new Error("playback failed"))
  fireEvent.click(button(m.play))
  expect(await screen.findByText(m.videoError)).toBeTruthy()
})
