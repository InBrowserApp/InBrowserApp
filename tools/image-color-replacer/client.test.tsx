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
import { recolor, pixelHex, parseHex } from "./core/recolor"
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

test("matches RGB distance inclusively, preserves alpha and skips invisible pixels", () => {
  expect(parseHex("  #A0bcde ")).toBe(0xa0bcde)
  expect(parseHex("#123")).toBeNull()
  const data = Uint8ClampedArray.of(
    51,
    51,
    51,
    128,
    51,
    51,
    52,
    255,
    0,
    0,
    0,
    0
  )
  expect(recolor(data, 0, 0x12ab34, 20)).toBe(1)
  expect([...data]).toEqual([18, 171, 52, 128, 51, 51, 52, 255, 0, 0, 0, 0])
  expect(recolor(data, 0xffffff, null, 100)).toBe(2)
  expect(data[3]).toBe(0)
  expect(pixelHex({ data, width: 3 } as ImageData, 0, 0)).toBeNull()
})

test("edits the example, compares the original and exports only the result", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleName)
  expect(screen.getByText(m.none)).toBeTruthy()
  const source = screen.getByLabelText(m.source + " (HEX)")
  fireEvent.change(source, { target: { value: "bad" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.change(screen.getByLabelText(m.source), {
    target: { value: "#ff0000" },
  })
  fireEvent.change(screen.getByLabelText(m.target + " (HEX)"), {
    target: { value: "00ff00" },
  })
  expect([...put.mock.lastCall![0].data]).toEqual([
    0, 255, 0, 255, 0, 0, 255, 128,
  ])
  fireEvent.click(screen.getByText(m.original))
  expect(put.mock.lastCall![0].data[0]).toBe(255)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "balloons-recolored.png")
  )
  expect(put.mock.lastCall![0].data[0]).toBe(0)
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.change(screen.getByRole("slider"), { target: { value: "100" } })
  expect(put.mock.lastCall![0].data[7]).toBe(0)
  fireEvent.click(screen.getByText(m.reset))
  expect(source).toHaveProperty("value", "")
  expect(screen.getByText(m.download)).toHaveProperty("disabled", true)
})

test("samples original colors and permits retry after a failed export", async () => {
  setup()()
  await screen.findByText(file.name)
  const canvas = screen.getByRole("img", { name: m.result })
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue(
    new DOMRect(10, 10, 100, 50)
  )
  const pick = () => fireEvent.click(canvas, { clientX: 85, clientY: 25 })
  pick()
  pick()
  expect(screen.getByLabelText(m.source + " (HEX)")).toHaveProperty(
    "value",
    "#0000FF"
  )
  encode.mockResolvedValueOnce(null)
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.saveError)
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-recolored.png")
  )
})

test("discards stale loads and releases decoded sources even on errors", async () => {
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  const pick = setup()
  pick()
  pick()
  await screen.findByText(file.name)
  await act(async () => pending.resolve({ ...source, width: 12 }))
  expect(screen.getByText("2 × 1 px")).toBeTruthy()
  load.mockRejectedValueOnce(new Error())
  pick()
  await screen.findByText(m.failed)
  expect(screen.getByText(file.name)).toBeTruthy()
  for (const dims of [
    { width: 8193 },
    { height: 8193 },
    { width: 4000, height: 3001 },
  ]) {
    load.mockResolvedValueOnce({ ...source, ...dims })
    await expect(openImage(file)).rejects.toThrow("Image too large")
  }
  expect(source.cleanup).toHaveBeenCalledTimes(5)
})
test("reports unavailable canvases and handles an empty file stem", async () => {
  vi.mocked(HTMLCanvasElement.prototype.getContext)
    .mockReturnValueOnce(null)
    .mockReturnValueOnce({
      fillRect: vi.fn(),
      getImageData: () => ({ data: new Uint8ClampedArray(4) }),
    } as unknown as CanvasRenderingContext2D)
  await expect(openImage(file)).rejects.toThrow("Canvas unavailable")
  await expect(openImage(file)).rejects.toThrow("Canvas allocation failed")
  expect((await openImage(new File(["x"], ".png"))).filename).toBe("image")
})

test("recovers when the preview canvas cannot allocate its output", async () => {
  const pick = setup()
  pick()
  await screen.findByText(file.name)
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(null)
  fireEvent.change(screen.getByLabelText(m.source + " (HEX)"), {
    target: { value: "ff0000" },
  })
  expect(screen.queryByText(m.download)).toBeNull()
  expect(screen.getByText(m.failed)).toBeTruthy()
  pick()
  await screen.findByText(m.download)
})
