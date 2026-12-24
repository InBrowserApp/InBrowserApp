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
import { defaults, fits, size } from "./core/render"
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
  vi.stubGlobal(
    "Path2D",
    class {
      roundRect() {}
      rect() {}
    }
  )
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    function (this: HTMLCanvasElement) {
      return {
        canvas: this,
        save: vi.fn(),
        restore: vi.fn(),
        clip: vi.fn(),
        scale: vi.fn(),
        fill: vi.fn(),
        createLinearGradient: () => ({ addColorStop: vi.fn() }),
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

test("fits padding around the original pixels without changing their scale", () => {
  expect(size({ width: 1200, height: 800 }, 60)).toEqual({
    width: 1320,
    height: 920,
  })
  expect(fits({ width: 8193, height: 1 })).toBe(false)
  expect(defaults({ width: 6000, height: 4000 }).padding).toBe(0)
  expect(defaults({ width: 8186, height: 400 }).maxPadding).toBe(3)
  expect(defaults({ width: 1360, height: 940 }).padding).toBe(113)
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("changes settings and renders a separate original-resolution PNG", async () => {
  load.mockResolvedValueOnce({ ...source, width: 2000, height: 1000 })
  setup()()
  await screen.findByText(m.download)
  expect(screen.getByRole("img").getAttribute("width")).toBe("1440")
  click(m.solid)
  fireEvent.change(screen.getByLabelText(m.solid, { selector: "input" }), {
    target: { value: "#007733" },
  })
  change(m.padding, "40")
  click(m.transparent)
  change(m.radius, "0")
  change(m.shadow, "0")
  screen.getByText("2080 × 1080 px")
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-styled.png")
  )
  expect(draw).toHaveBeenLastCalledWith(source.image, 40, 40, 2000, 1000)
  click(m.reset)
  expect(
    screen.getByRole("button", { name: m.ocean }).getAttribute("aria-pressed")
  ).toBe("true")
})
test("loads a local example and recovers from failed export", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: () => file }))
  setup()
  click(m.example)
  await screen.findByText(m.download)
  encode.mockResolvedValueOnce(null)
  click(m.download)
  await screen.findByText(m.saveError)
  click(m.reset)
  expect(screen.queryByText(m.saveError)).toBeNull()
})
test("blocks oversized renders and handles an unavailable canvas", async () => {
  load.mockResolvedValueOnce({ ...source, width: 8192, height: 1 })
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce({
    fillRect: vi.fn(),
    getImageData: () => ({ data: [0, 0, 0, 0] }),
  } as unknown as CanvasRenderingContext2D)
  setup()()
  await screen.findByText(m.saveError)
  expect(screen.getByLabelText(m.padding).hasAttribute("disabled")).toBe(true)
  expect(screen.getByLabelText(m.shadow).hasAttribute("disabled")).toBe(true)
  click(m.reset)
  expect(screen.getByRole("img")).toBeTruthy()
})
test("cleans up old and superseded images without replacing a good preview on failure", async () => {
  const upload = setup()
  const pending = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(pending.promise)
  upload()
  upload()
  await screen.findByText(m.download)
  const close = vi.fn()
  await act(async () => pending.resolve({ ...source, cleanup: close }))
  expect(close).toHaveBeenCalledOnce()
  load.mockRejectedValueOnce(Error())
  upload()
  await screen.findByText(m.failed)
  expect(screen.getByRole("img")).toBeTruthy()
  load.mockResolvedValueOnce({ ...source, width: 8193 })
  upload()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledOnce())
  cleanup()
  expect(source.cleanup).toHaveBeenCalledTimes(2)
})
test("ignores failed stale imports and suppresses stale downloads", async () => {
  const upload = setup()
  const read = Promise.withResolvers<LoadedImageSource>()
  load.mockReturnValueOnce(read.promise)
  upload()
  upload()
  await screen.findByText(m.download)
  await act(async () => read.reject(Error()))
  expect(screen.queryByRole("alert")).toBeNull()
  const exporting = Promise.withResolvers<Blob>()
  encode.mockReturnValueOnce(exporting.promise)
  click(m.download)
  upload()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledOnce())
  await act(async () => exporting.resolve(file))
  expect(downloadBlob).not.toHaveBeenCalled()
})

test("rejects oversized files before decoding and keeps the suffix on long names", async () => {
  const { container } = render(<Editor messages={m} />)
  const pick = (item: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [item] },
    })
  const large = new File([], "large.png")
  Object.defineProperty(large, "size", { value: 64 * 1024 ** 2 + 1 })
  pick(large)
  screen.getByText(m.limit)
  expect(load).not.toHaveBeenCalled()
  pick(new File([], "图".repeat(120) + ".png"))
  await screen.findByText(m.download)
  click(m.download)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalled())
  const name = vi.mocked(downloadBlob).mock.calls[0]![1]
  expect(name).toMatch(/^图+-styled\.png$/)
  expect(new TextEncoder().encode(name).length).toBeLessThanOrEqual(244)
})
