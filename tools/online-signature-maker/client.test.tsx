import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))

function setup() {
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: { load: vi.fn().mockResolvedValue([]) },
  })
  const data = new Uint8ClampedArray(6 * 5 * 4)
  const context = {
    canvas: { width: 1600, height: 720 },
    getImageData: vi.fn(() => ({ width: 6, height: 5, data })),
    drawImage: vi.fn(),
    clearRect: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    scale: vi.fn(),
    translate: vi.fn(),
    measureText: () => ({
      actualBoundingBoxLeft: 900,
      actualBoundingBoxRight: 900,
      actualBoundingBoxAscent: 100,
      actualBoundingBoxDescent: 25,
    }),
    fillText: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  render(<Maker messages={m} />)
  const canvas = screen.getByRole("img") as HTMLCanvasElement
  canvas.setPointerCapture = vi.fn()
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 800, 360)
  )
  return { canvas, context, data }
}

test("keeps strokes separate, supports dots, updates ink and restores both modes", () => {
  const { canvas, context } = setup()
  const first = { pointerId: 1, clientX: 10, clientY: 20, button: 0 }
  const other = { ...first, pointerId: 2 }
  fireEvent.pointerDown(canvas, { ...first, button: 2 })
  fireEvent.pointerDown(canvas, first)
  fireEvent.pointerDown(canvas, other)
  fireEvent.pointerMove(canvas, other)
  fireEvent.pointerUp(canvas, other)
  expect(canvas.setPointerCapture).toHaveBeenCalledTimes(1)
  fireEvent.pointerUp(canvas, first)
  expect(context.arc).toHaveBeenCalledWith(20, 40, 4.5, 0, 2 * Math.PI)
  fireEvent.pointerDown(canvas, first)
  fireEvent.pointerMove(canvas, { ...first, clientX: 20 })
  fireEvent.pointerUp(canvas, { ...first, clientX: 25, clientY: 30 })
  expect(context.quadraticCurveTo).toHaveBeenCalledWith(40, 40, 45, 50)
  fireEvent.change(screen.getByLabelText(m.width), {
    target: { value: "thick" },
  })
  fireEvent.change(screen.getByLabelText(m.ink), { target: { value: "blue" } })
  expect(context).toMatchObject({ lineWidth: 15, strokeStyle: "#1747ac" })
  click(m.undo)
  expect(button(m.download)).toHaveProperty("disabled", false)
  click(m.type)
  expect(button(m.download)).toHaveProperty("disabled", true)
  fireEvent.change(screen.getByLabelText(m.name), {
    target: { value: "  李明  " },
  })
  fireEvent.change(screen.getByLabelText(m.style), {
    target: { value: "serif" },
  })
  expect(context.fillText).toHaveBeenCalledWith("李明", 0, 37.5)
  click(m.draw)
  click(m.clear)
  expect(button(m.download)).toHaveProperty("disabled", true)
  click(m.type)
  expect(screen.getByLabelText(m.name)).toHaveProperty("value", "  李明  ")
  click(m.clear)
  expect(button(m.download)).toHaveProperty("disabled", true)
})

test("crops around visible ink and offers a new attempt after export errors", async () => {
  const { canvas, context, data } = setup()
  const png = new Blob(["png"], { type: "image/png" })
  const encode = vi
    .spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce(() => {
      throw new Error("encode")
    })
    .mockImplementation((cb) => cb(png))
  const sign = () => {
    fireEvent.pointerDown(canvas, { pointerId: 3, button: 0 })
    fireEvent.pointerCancel(canvas, { pointerId: 3 })
  }
  sign()
  click(m.download)
  expect(await screen.findByRole("alert")).toBeTruthy()
  data[(2 * 6 + 1) * 4 + 3] = 1
  sign()
  click(m.download)
  expect(await screen.findByRole("alert")).toBeTruthy()
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(png, "signature.png")
  )
  expect(screen.queryByRole("alert")).toBeNull()
  expect(encode.mock.instances[1]).toMatchObject({ width: 17, height: 17 })
  expect(context.drawImage).toHaveBeenCalledWith(context.canvas, 7, 6)
})
