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
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const gradient = vi.fn(() => ({ addColorStop: vi.fn() }))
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
        clearRect: vi.fn(),
        drawImage: vi.fn(),
        save: vi.fn(),
        restore: vi.fn(),
        scale: vi.fn(),
        createRadialGradient: gradient,
        getImageData: () => ({ data: [0, 0, 0, 255] }),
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

test("finishes a requested download even when the photo changes", async () => {
  const upload = setup()
  const pending = Promise.withResolvers<Blob>()
  encode.mockReturnValueOnce(pending.promise)
  upload()
  fireEvent.click(await screen.findByText(m.download))
  load.mockResolvedValueOnce({ ...source, width: 600 })
  upload()
  await waitFor(() =>
    expect(screen.getByRole("img").getAttribute("width")).toBe("600")
  )
  await act(async () => pending.resolve(file))
  expect(downloadBlob).toHaveBeenCalledWith(file, "photo-vignette.png")
})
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
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  await screen.findByText(m.failed)
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(false)
  expect(screen.getByRole("img").getAttribute("width")).toBe("1200")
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

test("checks file size before decoding and keeps the download suffix on long names", async () => {
  const upload = setup()
  const large = new File([], "large.png")
  Object.defineProperty(large, "size", { value: 64 * 1024 ** 2 + 1 })
  upload(large)
  screen.getByText(m.limit)
  expect(load).not.toHaveBeenCalled()
  upload(new File(["png"], "界".repeat(83) + ".png"))
  fireEvent.click(await screen.findByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      file,
      "界".repeat(77) + "-vignette.png"
    )
  )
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
test("previews the original without removing the chosen effect from export", async () => {
  setup()()
  const save = await screen.findByText(m.download)
  const change = (label: string, value: number) =>
    fireEvent.change(screen.getByRole("slider", { name: label }), {
      target: { value },
    })
  change(m.x, 25)
  change(m.y, 70)
  change(m.size, 50)
  fireEvent.click(screen.getByText(m.light))
  expect(gradient).toHaveBeenLastCalledWith(
    0.25,
    0.7,
    0.25,
    0.25,
    0.7,
    Math.SQRT1_2
  )
  gradient.mockClear()
  fireEvent.click(screen.getByText(m.original))
  expect(gradient).not.toHaveBeenCalled()
  fireEvent.click(save)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledOnce())
  expect(gradient).toHaveBeenCalledOnce()
  change(m.strength, 0)
  expect(gradient).toHaveBeenCalledOnce()
  encode.mockResolvedValueOnce(null)
  fireEvent.click(save)
  await screen.findByText(m.saveError)
  for (const [canvas] of encode.mock.calls)
    expect([canvas.width, canvas.height]).toEqual([0, 0])
  fireEvent.click(screen.getByText(m.reset))
  expect(gradient).toHaveBeenLastCalledWith(
    0.5,
    0.5,
    0.2,
    0.5,
    0.5,
    Math.SQRT1_2
  )
})

test("uses the preview bounds for the center and ignores secondary clicks", async () => {
  setup()()
  const preview = await screen.findByRole("img")
  vi.spyOn(preview, "getBoundingClientRect").mockReturnValue(
    new DOMRect(20, 50, 300, 200)
  )
  fireEvent.pointerUp(preview, { button: 0, clientX: 80, clientY: 200 })
  expect(gradient).toHaveBeenLastCalledWith(
    0.2,
    0.75,
    0.2,
    0.2,
    0.75,
    Math.SQRT1_2
  )
  gradient.mockClear()
  fireEvent.pointerUp(preview, { button: 2, clientX: 120, clientY: 150 })
  fireEvent.pointerUp(preview, { button: 0, clientX: 500, clientY: 150 })
  expect(gradient).not.toHaveBeenCalled()
})
