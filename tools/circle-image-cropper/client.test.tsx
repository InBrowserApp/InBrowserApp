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
import { openImage, exportPng, crop } from "./core/crop"
import m from "./messages/en.json"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  canvasBlob: vi.fn(),
  loadStillPhotoSource: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File(["png"], "photo.png", { type: "image/png" })
const source = {
  image: document.createElement("canvas"),
  width: 600,
  height: 400,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const encode = vi.mocked(canvasBlob)

const draw = vi.fn()
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    beginPath: vi.fn(),
    arc: vi.fn(),
    clip: vi.fn(),
    drawImage: draw,
  } as unknown as CanvasRenderingContext2D)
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

test("keeps the subject centered across zoom steps and clamps each edge", () => {
  let area = crop(source)
  for (let zoom = 101; zoom <= 800; zoom++) {
    area = crop(source, zoom, area.x + area.size / 2, area.y + area.size / 2)
    expect(area.x + area.size / 2).toBe(300)
    expect(area.y + area.size / 2).toBe(200)
  }
  expect(crop(source, 200, -500, 999)).toEqual({
    x: 0,
    y: 200,
    size: 200,
    zoom: 200,
  })
})
test("supports preview, keyboard, pointer, zoom, reset and transparent PNG", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  setup()
  fireEvent.click(screen.getByText(m.example))
  const canvas = await screen.findByRole("img", { name: m.preview })
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([100, 0, 400, 400])
  fireEvent.change(screen.getByRole("slider"), { target: { value: "200" } })
  fireEvent.keyDown(canvas, { key: "ArrowLeft", shiftKey: true })
  fireEvent.keyDown(canvas, { key: "ArrowDown" })
  fireEvent.keyDown(canvas, { key: "Home" })
  fireEvent.keyDown(canvas, { key: "ArrowLeft", ctrlKey: true })
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([210, 99, 200, 200])
  canvas.setPointerCapture = vi.fn()
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue({
    width: 200,
  } as DOMRect)
  fireEvent.pointerMove(canvas)
  fireEvent.pointerDown(canvas, { isPrimary: false })
  fireEvent.pointerDown(canvas, { isPrimary: true, button: 1 })
  fireEvent.pointerDown(canvas, {
    isPrimary: true,
    button: 0,
    pointerId: 1,
    clientX: 20,
    clientY: 30,
  })
  fireEvent.pointerMove(canvas, { pointerId: 2, clientX: 100, clientY: 10 })
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([210, 99, 200, 200])
  fireEvent.lostPointerCapture(canvas, { pointerId: 2 })
  fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 30, clientY: 50 })
  fireEvent.lostPointerCapture(canvas, { pointerId: 1 })
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([200, 79, 200, 200])
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("400 × 400 px")).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "sunset-circle.png")
  )
})

test("zoom and reset end an active drag", async () => {
  const pick = setup()
  pick()
  const canvas = await screen.findByRole("img", { name: m.preview })
  canvas.setPointerCapture = vi.fn()
  const slider = screen.getByRole("slider")
  const down = () =>
    fireEvent.pointerDown(canvas, {
      pointerId: 1,
      isPrimary: true,
      button: 0,
      clientX: 10,
      clientY: 10,
    })
  const move = () =>
    fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 50, clientY: 10 })
  down()
  fireEvent.change(slider, { target: { value: "200" } })
  move()
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([200, 100, 200, 200])
  down()
  fireEvent.click(screen.getByText(m.reset))
  move()
  expect(draw.mock.lastCall!.slice(1, 5)).toEqual([100, 0, 400, 400])
})

test("handles oversize files and unavailable canvas", async () => {
  load.mockResolvedValueOnce({ ...source, width: 6000, height: 5000 })
  await expect(openImage(file)).rejects.toThrow("Image too large")
  expect((await openImage(new File(["x"], ".png"))).filename).toBe("image")
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null)
  await expect(exportPng(source, crop(source))).rejects.toThrow(
    "Canvas unavailable"
  )
  setup()()
  await screen.findByRole("alert")
})
