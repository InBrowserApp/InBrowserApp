/// <reference lib="es2024.promise" />
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { beforeEach, afterEach, expect, test, vi } from "vitest"
import {
  canvasBlob,
  loadStillPhotoSource,
} from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { angle, initial, clamp } from "./core/geometry"
import Protractor from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
  canvasBlob: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const source = {
  image: document.createElement("canvas"),
  width: 2000,
  height: 1000,
  cleanup: vi.fn(),
}
const load = vi.mocked(loadStillPhotoSource)
const drawImage = vi.fn()
beforeEach(() => {
  const ctx = {
    drawImage,
    beginPath: vi.fn(),
    lineTo: vi.fn(),
    moveTo: vi.fn(),
    stroke: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    arc: vi.fn(),
    setTransform: vi.fn(),
    fillText: vi.fn(),
    strokeText: vi.fn(),
    closePath: vi.fn(),
    fill: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  load.mockResolvedValue(source)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
test("distinguishes straight, parallel and undefined rays in either direction", () => {
  expect(angle(initial)?.degrees).toBeCloseTo(60)
  const vertex = { x: 2, y: 2 },
    first = { x: 5, y: 2 }
  for (const [x, y, expected] of [
    [2, 5, 90],
    [3, 1, 45],
    [1, 3, 135],
    [4, 2, 0],
    [1, 2, 180],
  ] as const) {
    const second = { x, y }
    expect(angle({ vertex, first, second })?.degrees).toBeCloseTo(expected)
    expect(
      angle({ vertex, first: second, second: first })?.degrees
    ).toBeCloseTo(expected)
  }
  expect(angle({ vertex, first, second: vertex })).toBeNull()
  expect(clamp({ x: -1, y: 999 }, 560)).toEqual({ x: 0, y: 560 })
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  const view = render(<Protractor messages={m} lang="en" />)
  const canvas = view.container.querySelector("canvas")!
  canvas.setPointerCapture = vi.fn()
  canvas.getBoundingClientRect = () => new DOMRect(0, 0, 800, 560)
  function pointer(type: string, x: number, y: number, button = 0) {
    const event = new Event(type, { bubbles: true })
    Object.assign(event, {
      button,
      clientX: x,
      clientY: y,
      pointerId: 1,
      isPrimary: true,
    })
    fireEvent(canvas, event)
  }
  const upload = () =>
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [new File(["abc"], "photo.png")] },
    })
  return { canvas, pointer, upload }
}
test("moves by tap, drag and keyboard, blocks undefined readings and resets", () => {
  const { pointer } = setup()
  pointer("pointermove", 10, 10)
  pointer("pointerdown", 400, 100, 2)
  click(m.second)
  pointer("pointerdown", 400, 520)
  expect(screen.getByText("90°")).toBeTruthy()
  pointer("pointerdown", 400, 20)
  expect(screen.getByText("90°")).toBeTruthy()
  pointer("pointerdown", 680, 100)
  expect(screen.getByText("45°")).toBeTruthy()
  pointer("lostpointercapture", 0, 0)
  pointer("pointerdown", 400, 100)
  pointer("pointerdown", 720, 380)
  pointer("pointermove", 400, 380)
  expect(screen.getByText(m.overlap)).toBeTruthy()
  pointer("lostpointercapture", 0, 0)
  const key = (key: string, shiftKey = false) =>
    fireEvent.keyDown(screen.getByText(m.first), { key, shiftKey })
  key("Enter")
  key("ArrowDown", true)
  expect(screen.getByText("180°")).toBeTruthy()
  key("ArrowRight")
  expect(screen.getByText("174.3°")).toBeTruthy()
  click(m.reset)
  expect(screen.getByText("60°")).toBeTruthy()
})
test("loads a bounded image without stretching and exports an annotated PNG", async () => {
  const { upload } = setup()
  upload()
  expect(await screen.findByText(m.remove)).toBeTruthy()
  expect(source.cleanup).toHaveBeenCalledOnce()
  expect(drawImage).toHaveBeenCalledWith(source.image, 48, 124, 1504, 752)
  vi.mocked(canvasBlob).mockResolvedValueOnce(null)
  click(m.save)
  expect(await screen.findByText(m.saveFailed)).toBeTruthy()
  vi.mocked(canvasBlob).mockRejectedValueOnce(Error())
  await act(async () => {
    click(m.save)
  })
  expect(screen.getByText(m.saveFailed)).toBeTruthy()
  const blob = new Blob()
  vi.mocked(canvasBlob).mockResolvedValueOnce(blob)
  await act(async () => {
    click(m.save)
  })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "angle.png")
  expect(screen.queryByText(m.saveFailed)).toBeNull()
  click(m.remove)
  expect(screen.queryByText(m.remove)).toBeNull()
})
test("ignores late decodes and errors after a newer file is selected", async () => {
  const { upload } = setup()
  const old = Promise.withResolvers<typeof source>()
  const failed = Promise.withResolvers<typeof source>()
  load
    .mockReturnValueOnce(old.promise)
    .mockReturnValueOnce(failed.promise)
    .mockRejectedValueOnce(Error())
  upload()
  upload()
  upload()
  await waitFor(() => expect(screen.getByText(m.failed)).toBeTruthy())
  await act(async () => {
    old.resolve(source)
    failed.reject(Error())
  })
  expect(screen.queryByText(m.remove)).toBeNull()
})
test("places the chosen point inside another handle's hit radius", () => {
  const { pointer } = setup()
  click(m.second)
  pointer("pointerdown", 400, 370)
  expect(screen.getByText("90°")).toBeTruthy()
  expect(screen.getByText(m.second).getAttribute("aria-pressed")).toBe("true")
})
