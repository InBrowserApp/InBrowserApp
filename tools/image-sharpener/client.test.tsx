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
import { sharpenRows } from "./core/sharpen"
import { openImage } from "./core/image"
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
  const { container } = render(<Editor lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
function strip(...values: number[]) {
  return {
    width: values.length / 4,
    height: 1,
    data: new Uint8ClampedArray(values),
  } as ImageData
}
test("replicates boundary pixels and ignores fully transparent neighbors", () => {
  const row = strip(80, 90, 100, 255, 120, 90, 60, 255)
  const dest = strip(...row.data)
  sharpenRows(row, dest, 0, 100)
  expect([...dest.data]).toEqual([70, 90, 110, 255, 130, 90, 50, 255])
  row.data[7] = 0
  sharpenRows(row, dest, 0, 300)
  expect([...dest.data]).toEqual([80, 90, 100, 255, 0, 0, 0, 0])
})
test("weights translucent colors without changing coverage", () => {
  const row = strip(100, 100, 100, 255, 170, 170, 170, 128)
  const dest = strip(...row.data)
  sharpenRows(row, dest, 0, 100)
  expect([...dest.data]).toEqual([90, 90, 90, 255, 198, 198, 198, 128])
})
const click = (text: string) => fireEvent.click(screen.getByText(text))
async function ready() {
  await waitFor(() =>
    expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
      "disabled",
      false
    )
  )
}
test("changes amount from source, compares, zooms and saves sharpened pixels", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  setup()
  click(m.example)
  await ready()
  const range = screen.getByRole("slider", { name: m.amount })
  fireEvent.change(range, { target: { value: "0" } })
  await ready()
  expect(put).toHaveBeenLastCalledWith(pixels(), 0, 0)
  fireEvent.change(range, { target: { value: "150" } })
  await ready()
  click(m.actual)
  expect(screen.getByRole("region", { name: m.sharpened }).tabIndex).toBe(0)
  click(m.original)
  click(m.fit)
  const output = document.querySelector("canvas")
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "sample-sharpened.png")
  )
  expect(encode).toHaveBeenCalledWith(output, "image/png", 1)
  click(m.reset)
  expect(range).toHaveProperty("value", "100")
})
test("handles malformed and oversized images", async () => {
  const large = new File([], "large.png")
  Object.defineProperty(large, "size", { value: 64 * 1024 ** 2 + 1 })
  await expect(openImage(large)).rejects.toThrow("File too large")
  expect(load).not.toHaveBeenCalled()
  load.mockRejectedValueOnce(new Error())
  setup()()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  load.mockResolvedValueOnce({ ...source, width: 8193 })
  await expect(openImage(file)).rejects.toThrow("Image too large")
  expect(source.cleanup).toHaveBeenCalled()
})
test("keeps the current edit when a replacement fails to load", async () => {
  const open = setup()
  open()
  await ready()
  const slider = screen.getByRole("slider")
  fireEvent.change(slider, { target: { value: "180" } })
  load.mockRejectedValueOnce(new Error())
  open()
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  expect(screen.getByRole("slider")).toHaveProperty("value", "180")
  await ready()
})
test("pauses controls while a replacement image is decoding", async () => {
  const open = setup()
  open()
  await ready()
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  open()
  expect(screen.getByRole("group")).toHaveProperty("disabled", true)
  await act(async () => pending.resolve(source))
  await ready()
  expect(screen.getByRole("group")).toHaveProperty("disabled", false)
})
test("does not download a stale export after replacement", async () => {
  const deferred = Promise.withResolvers<Blob>()
  encode.mockReturnValueOnce(deferred.promise)
  const open = setup()
  open()
  await ready()
  click(m.download)
  open()
  await ready()
  await act(async () => deferred.resolve(file))
  expect(downloadBlob).not.toHaveBeenCalled()
  encode.mockResolvedValueOnce(null)
  click(m.download)
  expect((await screen.findByRole("alert")).textContent).toBe(m.saveError)
  click(m.download)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1))
  expect(screen.queryByRole("alert")).toBeNull()
})
test("ignores late file loads", async () => {
  const deferred = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(deferred.promise)
  const open = setup()
  open()
  open()
  await ready()
  await act(async () => deferred.resolve(source))
  expect(put).toHaveBeenCalledTimes(1)
})
test("checks canvas allocation and uses a fallback for a missing basename", async () => {
  const get = vi.mocked(HTMLCanvasElement.prototype.getContext)
  get.mockReturnValueOnce(null)
  await expect(openImage(file)).rejects.toThrow("Canvas unavailable")
  get.mockReturnValueOnce({
    fillRect: vi.fn(),
    getImageData: () => strip(0, 0, 0, 0),
  } as unknown as CanvasRenderingContext2D)
  await expect(openImage(file)).rejects.toThrow("Canvas allocation failed")
  load.mockResolvedValueOnce({ image: source.image, width: 2, height: 1 })
  expect((await openImage(new File(["png"], ".png"))).filename).toBe("image")
  load.mockResolvedValueOnce({ ...source, width: 4000, height: 4000 })
  await expect(openImage(file)).rejects.toThrow("Image too large")
})
test("keeps download disabled when pixel rendering fails", async () => {
  put.mockImplementationOnce(() => {
    throw new Error("render failed")
  })
  setup()()
  expect((await screen.findByRole("alert")).textContent).toBe(m.saveError)
  expect(screen.getByRole("button", { name: m.download })).toHaveProperty(
    "disabled",
    true
  )
})
