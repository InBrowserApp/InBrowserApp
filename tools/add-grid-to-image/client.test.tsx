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
import { defaults, layout } from "./core/grid"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 1200,
  height: 900,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const encode = vi.mocked(canvasBlob)
const draw = vi.fn()
const clear = vi.fn()
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      return {
        canvas: this,
        fillRect: vi.fn(),
        clearRect: clear,
        drawImage: draw,
        beginPath: vi.fn(),
        rect: vi.fn(),
        fill: vi.fn(),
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
  const { container } = render(<Editor messages={m} />)
  return (input = file) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [input] },
    })
}

test("positions guides at square intervals including a partial edge", () => {
  const settings = { ...defaults(source), divisions: 12, width: 2 }
  const a = layout(source, settings)
  expect(a.x).toHaveLength(11)
  expect(a.y).toHaveLength(8)
  expect(a.x[10]).toBe(1099)
  const b = layout(
    { width: 90, height: 160 },
    { ...settings, divisions: 4, width: 1 }
  )
  expect(b.x).toEqual([40, 80])
  expect(b.y).toEqual([40, 80, 120])
  const c = layout({ width: 100, height: 40 }, { ...settings, mode: "custom" })
  expect(c.x).toEqual([32, 66])
  expect(c.y).toEqual([12, 26])
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("keeps dimensions, toggles the transparent layer and recovers failed saves", async () => {
  setup()()
  const download = await screen.findByText(m.download)
  expect(draw).toHaveBeenLastCalledWith(source.image, 0, 0, 1200, 900)
  change(m.hex, "#ff6600")
  expect(screen.getByLabelText(m.color)).toHaveProperty("value", "#ff6600")
  change(m.mode, "custom")
  change(m.rows, "6")
  change(m.color, "#ff6611")
  change(m.hex, "#zz")
  expect(download.closest("button")!.disabled).toBe(true)
  expect(screen.getByText(m.invalid)).toBeTruthy()
  change(m.hex, "ffffff")
  draw.mockClear()
  fireEvent.click(screen.getByLabelText(m.transparent))
  expect(clear).toHaveBeenLastCalledWith(0, 0, 1200, 900)
  expect(draw).not.toHaveBeenCalled()
  fireEvent.click(download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-grid-only.png")
  )
  encode.mockResolvedValueOnce(null)
  fireEvent.click(download)
  await screen.findByText(m.saveError)
  fireEvent.click(screen.getByText(m.reset))
  fireEvent.click(download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-grid.png")
  )
})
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
  expect(downloadBlob).toHaveBeenCalledWith(file, "photo-grid.png")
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
  load.mockResolvedValueOnce({ ...source, width: 2, cleanup: vi.fn() })
  upload()
  await screen.findByText(m.small)
  load.mockResolvedValueOnce({ ...source, width: 8193 })
  upload()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledOnce())
  cleanup()
  expect(source.cleanup).toHaveBeenCalledTimes(2)
})
test("loads the sample and recovers from an unavailable canvas", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: () => file }))
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce({
    fillRect: vi.fn(),
    getImageData: () => ({ data: [0, 0, 0, 0] }),
  } as unknown as CanvasRenderingContext2D)
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.saveError)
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
      "界".repeat(78) + "-grid.png"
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
