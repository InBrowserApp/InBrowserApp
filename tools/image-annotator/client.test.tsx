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
import { openImage, exportPng } from "./core/draw"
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
const text = vi.fn(),
  rect = vi.fn(),
  line = vi.fn()
beforeEach(() => {
  load.mockResolvedValue(source)
  encode.mockResolvedValue(file)
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    beginPath: vi.fn(),
    rect,
    moveTo: vi.fn(),
    lineTo: line,
    stroke: vi.fn(),
    roundRect: vi.fn(),
    fill: vi.fn(),
    fillText: text,
    measureText: () => ({ width: 30 }),
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    drawImage: draw,
  } as unknown as CanvasRenderingContext2D)
})
afterEach(() => {
  document.documentElement.dir = ""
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
  addStep()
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
  addStep()
  fireEvent.click(screen.getByText(m.download))
  pick()
  await waitFor(() => expect(source.cleanup).toHaveBeenCalledTimes(2))
  await act(async () => pending.resolve(file))
  expect(downloadBlob).not.toHaveBeenCalled()
})

function addStep() {
  fireEvent.click(screen.getByText(m.step))
  fireEvent.keyDown(screen.getByRole("img", { name: m.canvas }), {
    key: "Enter",
  })
}
test("places numbered marks and text, undoes, redoes, and exports", async () => {
  setup()()
  const area = await screen.findByRole("img", { name: m.canvas })
  addStep()
  fireEvent.keyDown(area, { key: "Enter", repeat: true })
  addStep()
  expect(text).toHaveBeenLastCalledWith("2", 300, 200, expect.any(Number))
  fireEvent.click(screen.getByText(m.undo))
  expect(text).toHaveBeenLastCalledWith("1", 300, 200, expect.any(Number))
  fireEvent.click(screen.getByText(m.redo))
  expect(text).toHaveBeenLastCalledWith("2", 300, 200, expect.any(Number))
  fireEvent.click(screen.getByText(m.text))
  document.documentElement.dir = "rtl"
  fireEvent.change(screen.getByLabelText(m.color), {
    target: { value: "#00ff00" },
  })
  fireEvent.keyDown(area, { key: "Enter" })
  fireEvent.change(screen.getByLabelText(m.label), {
    target: { value: " Test " },
  })
  fireEvent.keyDown(area, { key: "ArrowRight", shiftKey: true })
  fireEvent.keyDown(area, { key: "Enter" })
  expect((area as HTMLCanvasElement).getContext("2d")).toMatchObject({
    fillStyle: "black",
    direction: "rtl",
  })
  expect(text).toHaveBeenLastCalledWith("Test", 310, 200, expect.any(Number))
  fireEvent.click(screen.getByText(m.download))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "photo-annotated.png")
  )
})
test("draws by keyboard, rejects empty shapes and cancels drafts", async () => {
  setup()()
  const area = await screen.findByRole("img", { name: m.canvas })
  fireEvent.focus(area)
  fireEvent.keyDown(area, { key: "Enter", ctrlKey: true })
  for (const key of [
    "Enter",
    "Enter",
    "Enter",
    "ArrowDown",
    "Escape",
    "Enter",
    "ArrowLeft",
    "Enter",
  ])
    fireEvent.keyDown(area, { key })
  expect(line).toHaveBeenCalledWith(299, 201)
  fireEvent.blur(area)
  fireEvent.click(screen.getByText(m.box))
  for (const key of [
    "Enter",
    "ArrowLeft",
    "Enter",
    "Enter",
    "ArrowLeft",
    "ArrowUp",
    "Enter",
  ])
    fireEvent.keyDown(area, { key })
  expect(rect).toHaveBeenLastCalledWith(299, 200, -1, -1)
})
test("maps pointer coordinates and ignores cancelled drags", async () => {
  setup()()
  const area = await screen.findByRole("img", { name: m.canvas })
  area.setPointerCapture = vi.fn()
  vi.spyOn(area, "getBoundingClientRect").mockReturnValue({
    width: 300,
    height: 200,
    left: 10,
    top: 5,
  } as DOMRect)
  fireEvent.click(screen.getByText(m.box))
  const start = {
    pointerId: 1,
    isPrimary: true,
    button: 0,
    clientX: 50,
    clientY: 55,
  }
  fireEvent.pointerDown(area, { ...start, isPrimary: false })
  fireEvent.pointerDown(area, start)
  fireEvent.pointerMove(area, { ...start, clientX: 60, clientY: 85 })
  expect(rect).toHaveBeenCalledWith(80, 100, 20, 60)
  fireEvent.lostPointerCapture(area, start)
  expect(screen.getByText(m.undo).closest("button")!.disabled).toBe(true)
  fireEvent.pointerDown(area, start)
  fireEvent.pointerUp(area, { ...start, clientX: 420, clientY: -2 })
  expect(rect).toHaveBeenLastCalledWith(80, 100, 520, -100)
})
test("accepts pasted images and reports missing canvas", async () => {
  setup()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
  fireEvent.paste(document, { clipboardData: { files: [] } })
  fireEvent.paste(document, { clipboardData: { files: [file] } })
  await screen.findByText(m.failed)
  await expect(exportPng(source, [])).rejects.toThrow("Canvas")
})
test("loads the sample and releases oversized images", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => file }))
  setup()
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleName)
  load.mockResolvedValueOnce({ ...source, width: 60001 })
  await expect(openImage(file)).rejects.toThrow("large")
  expect(source.cleanup).toHaveBeenCalledOnce()
  expect((await openImage(new File([], ".png"))).filename).toBe("image")
})
