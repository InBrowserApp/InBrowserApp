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
import { placement, formats } from "./core/frame"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const put = vi.fn()
const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 1200,
  height: 900,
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
        fillRect: vi.fn(),
        drawImage: vi.fn(),
        putImageData: put,
        getImageData: () => ({ data: new Uint8ClampedArray(4) }),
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
  expect(screen.getByRole("combobox").closest("fieldset")!.disabled).toBe(true)
  await screen.findByText(m.failed)
  expect(screen.getByRole("combobox").closest("fieldset")!.disabled).toBe(false)
  expect(screen.getByRole("img").getAttribute("width")).toBe("1080")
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
  fireEvent.click(screen.getByText(m.reset))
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
test("centers the full foreground at every aspect ratio even on thin images", () => {
  expect(placement({ width: 1600, height: 900 }, formats[3]!, 100)).toEqual({
    x: 0,
    y: 656,
    width: 1080,
    height: 608,
  })
  for (const frame of formats) {
    for (const photo of [
      { width: 8192, height: 1 },
      { width: 1, height: 8192 },
      { width: 230, height: 600 },
    ]) {
      const { x, y, width, height } = placement(photo, frame, 67)
      expect(Math.min(x, y, width, height)).toBeGreaterThan(0)
      expect(Math.abs(frame.width - width - 2 * x)).toBeLessThanOrEqual(1)
      expect(Math.abs(frame.height - height - 2 * y)).toBeLessThanOrEqual(1)
    }
  }
})
test("limits file size before decode, exports the selected frame and retries a failed download", async () => {
  const upload = setup()
  const large = new File([], "large.png")
  Object.defineProperty(large, "size", { value: 64 * 1024 ** 2 + 1 })
  upload(large)
  screen.getByText(m.limit)
  expect(load).not.toHaveBeenCalled()
  load.mockResolvedValueOnce({ ...source, width: 3001, height: 3000 })
  upload(new File(["png"], ".png"))
  await screen.findByText(m.same)
  fireEvent.change(screen.getByRole("slider", { name: m.size }), {
    target: { value: 75 },
  })
  expect(screen.queryByText(m.same)).toBeNull()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "4" } })
  const preview = screen.getByRole("img")
  expect(preview.getAttribute("width")).toBe("1920")
  encode.mockResolvedValueOnce(null)
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.saveError)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "image-1920x1080.png")
  )
  fireEvent.click(screen.getByText(m.reset))
  expect(preview.getAttribute("width")).toBe("1080")
})
test("ignores a stale decode failure after another file has loaded", async () => {
  const upload = setup()
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  upload()
  upload()
  await screen.findByText(m.download)
  await act(async () => pending.reject(new Error("stale")))
  expect(screen.queryByRole("alert")).toBeNull()
})
test("reuses the backdrop only while its frame and blur stay the same", async () => {
  setup()()
  await screen.findByText(m.download)
  fireEvent.change(screen.getByRole("slider", { name: m.size }), {
    target: { value: 80 },
  })
  expect(put).toHaveBeenCalledOnce()
  fireEvent.change(screen.getByRole("slider", { name: m.blur }), {
    target: { value: 64 },
  })
  expect(put).toHaveBeenCalledTimes(2)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  expect(put).toHaveBeenCalledTimes(3)
})
