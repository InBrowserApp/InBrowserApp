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
import { adjust, neutral } from "./core/adjust"
import { openImage, exportPng } from "./core/image"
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
  vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) => {
    fn(0)
    return 1
  })
  vi.stubGlobal("cancelAnimationFrame", vi.fn())
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

test("preserves alpha, clips channels and makes perceptual grayscale", () => {
  const data = pixels().data
  adjust(data, neutral)
  expect(data).toEqual(pixels().data)
  adjust(data, { ...neutral, saturation: -100 })
  expect([...data]).toEqual([54, 54, 54, 255, 18, 18, 18, 128])
  adjust(data, { ...neutral, brightness: 100 })
  expect([...data]).toEqual([255, 255, 255, 255, 255, 255, 255, 128])
  adjust(data, { ...neutral, contrast: -100 })
  expect([...data]).toEqual([128, 128, 128, 255, 128, 128, 128, 128])
})

function setup() {
  const { container } = render(<Editor lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}

test("previews edits, compares the original, exports adjusted pixels and resets", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleName)
  const range = screen.getByRole("slider", { name: m.saturation })
  fireEvent.change(range, { target: { value: "-100" } })
  expect(put.mock.lastCall![0].data[0]).toBe(54)
  fireEvent.click(screen.getByText(m.original))
  expect(put.mock.lastCall![0].data[0]).toBe(255)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "sunset-adjusted.png")
  )
  expect(put.mock.lastCall![0].data[0]).toBe(54)
  fireEvent.click(screen.getByText(m.reset))
  expect(range).toHaveProperty("value", "0")
})

test("handles failed replacement, export errors and cleanup", async () => {
  const pick = setup()
  pick()
  await screen.findByText(file.name)
  load.mockRejectedValueOnce(new Error())
  pick()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  expect(screen.getByText(file.name)).toBeTruthy()
  pick()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledOnce())
  encode.mockResolvedValueOnce(null)
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.saveError)
  expect(downloadBlob).not.toHaveBeenCalled()
})

test("discards stale loads and skips downloads after replacement", async () => {
  const pick = setup()
  const old = Promise.withResolvers<LoadedImageSource>()
  const failed = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(old.promise).mockReturnValueOnce(failed.promise)
  pick()
  pick()
  pick()
  await screen.findByText(file.name)
  await act(async () => {
    old.resolve(source)
    failed.reject(new Error())
  })
  expect(source.cleanup).toHaveBeenCalledOnce()
  expect(screen.queryByRole("alert")).toBeNull()
  const pending = Promise.withResolvers<Blob>()
  encode.mockReturnValueOnce(pending.promise)
  fireEvent.click(screen.getByText(m.download))
  pick()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledTimes(2))
  await act(async () => pending.resolve(file))
  expect(downloadBlob).not.toHaveBeenCalled()
})

test("caps decoded size, catches canvas errors and exports in bands", async () => {
  load.mockResolvedValueOnce({ ...source, width: 6000, height: 5000 })
  await expect(openImage(file)).rejects.toThrow("Too many pixels")
  expect(source.cleanup).toHaveBeenCalledOnce()
  vi.mocked(HTMLCanvasElement.prototype.getContext)
    .mockReturnValueOnce(null)
    .mockReturnValueOnce({
      fillRect: vi.fn(),
      getImageData: () => ({ data: new Uint8ClampedArray(4) }),
    } as unknown as CanvasRenderingContext2D)
  await expect(openImage(file)).rejects.toThrow("Canvas unavailable")
  await expect(openImage(file)).rejects.toThrow("Canvas size unavailable")
  expect((await openImage(new File(["x"], ".png"))).filename).toBe("image")
  expect(
    await exportPng(
      { ...source, width: 1024, height: 1001 },
      { ...neutral, brightness: 10 },
      () => true
    )
  ).toBe(file)
  expect(put).toHaveBeenCalledTimes(3)
})

test("skips pixel work for neutral export and stops stale edits before encoding", async () => {
  const full = { ...source, width: 1024, height: 1001 }
  expect(await exportPng(full, neutral, () => true)).toBe(file)
  expect(put).not.toHaveBeenCalled()
  encode.mockClear()
  let active = true
  const pending = exportPng(full, { ...neutral, contrast: 20 }, () => active)
  active = false
  expect(await pending).toBeNull()
  expect(put).toHaveBeenCalledOnce()
  expect(encode).not.toHaveBeenCalled()
})
