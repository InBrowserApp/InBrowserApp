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
import { correction, neutral, pick as sample } from "./core/adjust"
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
  data: Uint8ClampedArray.of(200, 180, 150, 255, 0, 0, 255, 128),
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

test("balances warm gray in linear light, preserves alpha and rejects unsuitable references", () => {
  const original = pixels()
  const data = original.data
  correction(neutral)(data)
  expect(data).toEqual(pixels().data)
  const ref = sample(original as ImageData, 0, 0)!
  expect(ref.temperature).toBeLessThan(0)
  correction(ref)(data)
  expect(
    Math.max(...data.slice(0, 3)) - Math.min(...data.slice(0, 3))
  ).toBeLessThanOrEqual(1)
  expect(data[0]).toBeCloseTo(183, -1)
  expect(data[7]).toBe(128)
  expect(sample(original as ImageData, 1, 1)).toBeNull()
  for (const rgb of [
    [0, 0, 0],
    [255, 255, 255],
    [235, 50, 50],
    [90, 210, 90],
  ]) {
    data.set(rgb)
    expect(sample(original as ImageData, 0, 0)).toBeNull()
  }
})
function setup() {
  const { container } = render(<Editor lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}

test("previews edits, compares the original, exports adjusted pixels and resets", async () => {
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 2
      naturalHeight = 1
      decode = vi.fn()
    }
  )
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleName)
  const canvas = screen.getByRole("button", {
    name: m.adjusted + " · " + m.pick,
  })
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    width: 2,
    height: 1,
  } as DOMRect)
  const range = screen.getByRole("slider", { name: m.temperature })
  fireEvent.click(canvas, { clientX: 1, clientY: 0 })
  expect(screen.getByRole("alert").textContent).toBe(m.unsuitable)
  fireEvent.keyDown(canvas, { key: "Tab" })
  fireEvent.keyDown(canvas, { key: "ArrowLeft" })
  fireEvent.click(canvas)
  fireEvent.click(canvas, { detail: 1, clientX: 0, clientY: 0 })
  expect(
    Number(range.getAttribute("value") ?? (range as HTMLInputElement).value)
  ).toBeLessThan(0)
  fireEvent.change(range, { target: { value: "-100" } })
  const adjusted = put.mock.lastCall![0].data[0]
  expect(adjusted).toBeLessThan(200)
  fireEvent.click(screen.getByText(m.original))
  expect(put.mock.lastCall![0].data[0]).toBe(200)
  fireEvent.click(screen.getByText(m.download))
  fireEvent.click(canvas)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "still-life-balanced.png")
  )
  expect(put.mock.lastCall![0].data[0]).toBe(adjusted)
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
  expect(screen.queryByText(file.name)).toBeNull()
  pick()
  await screen.findByText(file.name)
  expect(source.cleanup).toHaveBeenCalledOnce()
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
  await expect(openImage({ size: 64 * 1024 ** 2 + 1 } as File)).rejects.toThrow(
    "File too large"
  )
  load.mockResolvedValueOnce({ ...source, width: 6000, height: 5000 })
  await expect(openImage(file)).rejects.toThrow("Too many pixels")
  load.mockResolvedValueOnce({ ...source, width: 8193, cleanup: undefined })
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
      { ...neutral, temperature: 10 },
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
  const pending = exportPng(full, { ...neutral, tint: 20 }, () => active)
  active = false
  expect(await pending).toBeNull()
  expect(put).toHaveBeenCalledOnce()
  expect(encode).not.toHaveBeenCalled()
})

test("clamps clicks left of the second row to its first pixel", () => {
  const image = {
    width: 2,
    height: 2,
    data: Uint8ClampedArray.of(
      0,
      0,
      0,
      0,
      150,
      180,
      200,
      255,
      200,
      180,
      150,
      255,
      0,
      0,
      0,
      0
    ),
  } as ImageData
  expect(sample(image, -0.001, 0.6)!.temperature).toBeLessThan(0)
})
