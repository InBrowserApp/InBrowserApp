import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { withOcrWorker } from "@workspace/ocr-models/worker"
import { recognize } from "./recognize"
import type { SubtitleTrack } from "./pgs"

vi.mock("@workspace/ocr-models/worker", () => ({ withOcrWorker: vi.fn() }))
const worker = { recognize: vi.fn() }
const frame = {
  width: 2,
  height: 1,
  data: Uint8ClampedArray.of(255, 255, 255, 255),
} as ImageData
const ctx = { fillRect: vi.fn(), putImageData: vi.fn(), drawImage: vi.fn() }
const track: SubtitleTrack = {
  cues: [
    { index: 2, start: 100, end: 200 },
    { index: 3, start: 500, end: null },
  ],
  image: (index) => (index === 2 ? frame : undefined),
  dispose: () => {},
}
const pending = track.cues.map((cue, position) => ({ cue, position }))

beforeEach(() => {
  vi.resetAllMocks()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as never
  )
  vi.mocked(withOcrWorker).mockImplementation(
    async (_lang, _english, _signal, _progress, run) => run(worker as never)
  )
})
afterEach(() => vi.restoreAllMocks())

it("renders a padded OCR image and only emits text for rendered cues", async () => {
  worker.recognize.mockResolvedValue({ data: { text: " 試 驗 " } })
  const progress = vi.fn()
  const text = vi.fn()
  await recognize(
    track,
    pending,
    "chi_tra",
    new AbortController().signal,
    progress,
    text
  )
  expect(worker.recognize).toHaveBeenCalledOnce()
  expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 26, 25)
  expect(progress.mock.calls).toEqual([[0], [1]])
  expect(text).toHaveBeenCalledExactlyOnceWith({ position: 0, text: "試驗" })
  worker.recognize.mockResolvedValue({ data: { text: " Te st " } })
  await recognize(
    track,
    pending,
    "eng",
    new AbortController().signal,
    progress,
    text
  )
  expect(text).toHaveBeenLastCalledWith({ position: 0, text: "Te st" })
})

it("never publishes a result after cancellation", async () => {
  const abort = new AbortController()
  worker.recognize.mockImplementation(async () => {
    abort.abort()
    return { data: { text: "ignored" } }
  })
  const text = vi.fn()
  await expect(
    recognize(track, pending, "eng", abort.signal, vi.fn(), text)
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(text).not.toHaveBeenCalled()
})
