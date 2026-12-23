/// <reference lib="es2024.promise" />
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Editor from "./client"
import { invert, processImage } from "./core/invert"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 2,
  height: 1,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const encode = vi.mocked(canvasBlob)
const pixels = () => ({
  width: 2,
  height: 1,
  data: Uint8ClampedArray.of(255, 0, 0, 255, 0, 0, 255, 128),
})
const put = vi.fn()
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      return {
        canvas: this,
        fillRect: vi.fn(),
        clearRect: vi.fn(),
        drawImage: vi.fn(),
        getImageData: pixels,
        putImageData: put,
        createImageData: pixels,
      } as unknown as CanvasRenderingContext2D
    }
  )
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

function setup() {
  const { container } = render(<Editor messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
test("inverts individual RGB channels without changing opacity", () => {
  const data = Uint8ClampedArray.of(
    32,
    100,
    220,
    255,
    255,
    0,
    0,
    128,
    0,
    0,
    0,
    0
  )
  const original = data.slice()
  invert(data)
  expect([...data]).toEqual([
    223, 155, 35, 255, 0, 255, 255, 128, 255, 255, 255, 0,
  ])
  invert(data)
  expect(data).toEqual(original)
})
test("compares and downloads the processed file, then clears it", async () => {
  const pick = setup()
  pick()
  await screen.findByText(m.inverted)
  expect(source.cleanup).toHaveBeenCalled()
  expect(put).toHaveBeenCalledWith(
    expect.objectContaining({
      data: Uint8ClampedArray.of(0, 255, 255, 255, 255, 255, 0, 128),
    }),
    0,
    0
  )
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(file, "photo-inverted.png")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByText(m.download)).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
})
test("rejects excessive allocations and stops between strips", async () => {
  const active = () => true
  await expect(
    processImage({ size: 64 * 1024 * 1024 + 1 } as File, active)
  ).rejects.toThrow("File too large")
  for (const size of [
    { width: 8193, height: 1 },
    { width: 4000, height: 4001 },
  ]) {
    load.mockResolvedValueOnce({ ...source, ...size })
    await expect(processImage(file, active)).rejects.toThrow("Image too large")
  }
  load.mockResolvedValue({ ...source, width: 1024, height: 501 })
  expect(
    await processImage(
      file,
      vi.fn().mockReturnValueOnce(true).mockReturnValue(false)
    )
  ).toBeNull()
  expect(encode).not.toHaveBeenCalled()
  await processImage(file, active)
  expect(put).toHaveBeenLastCalledWith(expect.anything(), 0, 500)
})
test("rejects missing contexts, failed allocations and invalid encodings", async () => {
  const pick = setup()
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(null)
  pick()
  await screen.findByText(m.failed)
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce({
    fillRect: vi.fn(),
    getImageData: () => ({ data: [0, 0, 0, 0] }),
  } as unknown as CanvasRenderingContext2D)
  await expect(processImage(file, () => true)).rejects.toThrow(
    "Canvas allocation failed"
  )
  encode.mockResolvedValueOnce(null)
  pick()
  await screen.findByText(m.saveError)
})
test("pastes images, ignores text and keeps the latest selection", async () => {
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  const pick = setup()
  pick()
  fireEvent.paste(document, { clipboardData: { files: [] } })
  fireEvent.paste(document, { clipboardData: { files: [file] } })
  await screen.findByText(m.inverted)
  await act(async () => pending.resolve(source))
  expect(encode).toHaveBeenCalledTimes(1)
  expect(source.cleanup).toHaveBeenCalledTimes(2)
})
test("uses a local sample and discards stale failures", async () => {
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 960
      naturalHeight = 640
      decode = vi.fn()
    }
  )
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  const pick = setup()
  pick()
  fireEvent.click(screen.getByText(m.example))
  await waitFor(() => expect(screen.getByText(m.sampleName)).toBeTruthy())
  await act(async () => pending.reject(Error()))
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(file, "Mountain lake-inverted.png")
})
test("discards a cancelled read and gives extension-only files a basename", async () => {
  expect(await processImage(file, () => false)).toBeNull()
  setup()
  fireEvent.paste(document, {
    clipboardData: {
      files: [new File(["png"], ".png", { type: "image/png" })],
    },
  })
  fireEvent.click(await screen.findByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(file, "image-inverted.png")
})

test("leaves the current photo alone when pasting into a text control", async () => {
  const pick = setup()
  pick()
  await screen.findByText(m.inverted)
  const editor = document.createElement("textarea")
  document.body.append(editor)
  try {
    expect(fireEvent.paste(editor, { clipboardData: { files: [file] } })).toBe(
      true
    )
    expect(load).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("status").textContent).toContain("2 × 1 px")
  } finally {
    editor.remove()
  }
})
