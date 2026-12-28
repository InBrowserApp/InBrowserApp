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
import { blend, fits, tileSize } from "./tile"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 20,
  height: 15,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const encode = vi.mocked(canvasBlob)
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      return {
        canvas: this,
        drawImage: vi.fn(),
        putImageData: vi.fn(),
        getImageData: () => ({
          data: new Uint8ClampedArray(this.width * this.height * 4),
          width: this.width,
          height: this.height,
        }),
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
  return (input = file) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [input] },
    })
}

test("releases superseded images and keeps a good result after a bad file", async () => {
  const upload = setup()
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  upload()
  upload()
  await screen.findByText(m.download)
  const close = vi.fn()
  await act(async () => pending.resolve({ ...source, cleanup: close }))
  expect(close).toHaveBeenCalledOnce()
  load.mockRejectedValueOnce(new Error())
  upload()
  expect(screen.getByRole("slider").closest("fieldset")!.disabled).toBe(true)
  await screen.findByText(m.failed)
  expect(screen.getByRole("slider").closest("fieldset")!.disabled).toBe(false)
  expect(screen.getByRole("img").getAttribute("width")).toBe("48")
  load.mockResolvedValueOnce({ ...source, width: 8193 })
  upload()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledOnce())
  cleanup()
  expect(source.cleanup).toHaveBeenCalledTimes(2)
})
test("loads the sample and recovers from an unavailable canvas", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: () => file }))
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(
    {} as unknown as CanvasRenderingContext2D
  )
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.previewError)
  fireEvent.click(screen.getByText(m.single))
  expect(screen.queryByRole("alert")).toBeNull()
})

test("skips a late example after the user picks a file", async () => {
  const sample = Promise.withResolvers<Response>()
  vi.stubGlobal("fetch", () => sample.promise)
  const upload = setup()
  fireEvent.click(screen.getByText(m.example))
  upload()
  await screen.findByText(m.download)
  await act(async () => sample.resolve(new Response("sample")))
  expect(load).toHaveBeenCalledOnce()
})
test("keeps the overlap within half of either side and checks canvas limits", () => {
  expect(fits({ width: 7, height: 100 })).toBe(false)
  expect(fits({ width: 4001, height: 3000 })).toBe(false)
  expect(tileSize({ width: 9, height: 101 }, 50)).toEqual({
    width: 5,
    height: 51,
  })
  expect(tileSize({ width: 8, height: 100 }, 5)).toEqual({
    width: 5,
    height: 95,
  })
})
test("joins adjacent samples across both axes and ignores transparent colors", () => {
  const width = 12,
    height = 10
  const data = new Uint8ClampedArray(width * height * 4)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      data.set([x, y, 0, 255], 4 * (width * y + x))
  const read = (x: number, y: number) =>
    Array.from(data.slice((width * y + x) * 4, (width * y + x) * 4 + 4))
  data.set([255, 0, 0, 0], 4 * (5 * width + 1))
  blend({ width, height, data } as ImageData, { width: 9, height: 7 })
  expect(read(0, 0)).toEqual([9, 7, 0, 255])
  expect(read(8, 6)).toEqual([8, 6, 0, 255])
  expect(read(1, 5)).toEqual([10, 5, 0, 128])
  expect(read(1, 1)).toEqual([6, 4, 0, 255])
})
test("exports the tile even in original mode, recovers after an encoding error and resets", async () => {
  const upload = setup()
  const large = new File([], "large.png")
  Object.defineProperty(large, "size", { value: 64 * 1024 ** 2 + 1 })
  upload(large)
  screen.getByText(m.failed)
  expect(load).not.toHaveBeenCalled()
  upload(new File(["png"], ".png"))
  await screen.findByText(m.download)
  const slider = screen.getByRole("slider")
  const click = (text: string) =>
    fireEvent.click(screen.getByRole("button", { name: text }))
  click(m.original)
  fireEvent.change(slider, { target: { value: "40" } })
  expect(
    screen.getByRole("button", { name: m.repeat }).getAttribute("aria-pressed")
  ).toBe("true")
  click(m.single)
  fireEvent.change(slider, { target: { value: "50" } })
  click(m.reset)
  expect(screen.getByRole("img").getAttribute("width")).toBe("48")
  click(m.original)
  encode.mockResolvedValueOnce(null)
  click(m.download)
  await screen.findByText(m.saveError)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "image-tile.png")
  )
  expect(encode.mock.calls[1]![0].width).toBe(16)
  expect(encode.mock.calls[1]![0].height).toBe(12)
})

test("ignores a late failure after a replacement has loaded", async () => {
  const upload = setup()
  const stale = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(stale.promise)
  upload()
  upload()
  await screen.findByText(m.download)
  await act(async () => stale.reject(new Error()))
  expect(screen.queryByRole("alert")).toBeNull()
})

test("lets the keyboard pan the actual tile and uses it for export", async () => {
  const upload = setup()
  load.mockResolvedValueOnce({ ...source, width: 8, height: 8192 })
  upload()
  const click = (text: string) =>
    fireEvent.click(screen.getByRole("button", { name: text }))
  await screen.findByText(m.download)
  click(m.single)
  click(m.actual)
  expect(screen.getByRole("region").tabIndex).toBe(0)
  expect(screen.getByRole("img").getAttribute("height")).toBe("6554")
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-tile.png")
  )
  expect(encode.mock.calls[0]![0]).toBe(screen.getByRole("img"))
  click(m.fit)
  click(m.actual)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "30" } })
  screen.getByText(m.actual)
})
