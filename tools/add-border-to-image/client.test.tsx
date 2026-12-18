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
import { defaults, layout } from "./core/edge"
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
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}

test("allocates odd square padding to the right or bottom and limits output area", () => {
  const base = defaults(source)
  expect(layout({ width: 5, height: 2 }, { ...base, mode: "square" })).toEqual({
    x: 0,
    y: 1,
    width: 5,
    height: 5,
    fill: "#FFFFFF",
  })
  expect(
    layout(
      { width: 2, height: 7 },
      { ...base, mode: "square", transparent: true }
    )
  ).toEqual({ x: 2, y: 0, width: 7, height: 7, fill: null })
  expect(layout({ width: 5000, height: 1 }, { ...base, mode: "square" })).toBe(
    "limit"
  )
  expect(defaults({ width: 6000, height: 4000 }).width).toBe("0")
  expect(defaults({ width: 8190, height: 1 }).width).toBe("1")
  expect(layout(source, { ...base, width: "8191" })).toBe("limit")
  expect(layout(source, { ...base, width: "1.2" })).toBe("pixels")
  expect(layout(source, { ...base, color: "bad" })).toBe("invalid")
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("keeps the source area clear, moves it with margins and saves at full size", async () => {
  setup()()
  const download = await screen.findByText(m.download)
  expect(clear).toHaveBeenCalledWith(20, 20, 2, 1)
  change(m.hex, "#ff6600")
  change(m.width, "-1")
  expect((screen.getByLabelText(m.color) as HTMLInputElement).value).toBe(
    "#ff6600"
  )
  expect(screen.getByRole("alert").textContent).toBe(m.pixels)
  change(m.mode, "custom")
  change(m.left, "3")
  change(m.top, "0")
  expect(draw).toHaveBeenLastCalledWith(source.image, 3, 0, 2, 1)
  change(m.color, "#ff6611")
  change(m.hex, "#zz")
  expect(download.closest("button")!.disabled).toBe(true)
  fireEvent.click(screen.getByLabelText(m.transparent))
  expect(clear).toHaveBeenLastCalledWith(0, 0, 25, 21)
  encode.mockResolvedValueOnce(null)
  fireEvent.click(download)
  await screen.findByText(m.saveError)
  fireEvent.click(screen.getByText(m.reset))
  fireEvent.click(download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-border.png")
  )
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
  await screen.findByText(m.failed)
  expect(screen.getByRole("img").getAttribute("width")).toBe("42")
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
