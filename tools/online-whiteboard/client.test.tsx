import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Whiteboard from "./client"
import { Board, clamp, extend, type Mark } from "./core/board"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const ctx = {
  canvas: document.createElement("canvas"),
  fillRect: vi.fn(),
  drawImage: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  stroke: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  ellipse: vi.fn(),
  rect: vi.fn(),
}
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
function setup() {
  render(<Whiteboard messages={m} />)
  const canvas = screen.getAllByRole("img")[0] as HTMLCanvasElement
  canvas.setPointerCapture = vi.fn()
  vi.spyOn(canvas, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 800, 500)
  )
  return canvas
}
it("keeps the flattened drawing when 100 edits are undone", () => {
  const board = new Board()
  board.undo()
  board.redo()
  const mark: Mark = {
    tool: "line",
    size: 5,
    color: "red",
    points: [{ x: 0, y: 0 }],
  }
  extend(mark, clamp(-20, 2000))
  extend(mark, clamp(1800, 1600))
  expect(mark.points).toEqual([
    { x: 0, y: 0 },
    { x: 1600, y: 1000 },
  ])
  for (let i = 0; i < 101; i++) board.commit(mark)
  for (let i = 0; i < 100; i++) board.undo()
  expect(board.canUndo).toBe(false)
  expect(board.blank).toBe(false)
  board.redo()
  board.commit(null)
  expect(board.canRedo).toBe(false)
  expect(board.blank).toBe(true)
})
it("draws only the captured pointer and cancels an interrupted drag", () => {
  const c = setup()
  const a = { pointerId: 1, clientX: 50, clientY: 20, button: 0 }
  const b = { ...a, pointerId: 2 }
  fireEvent.pointerDown(c, { ...a, button: 2 })
  fireEvent.pointerDown(c, a)
  fireEvent.pointerDown(c, b)
  fireEvent.pointerMove(c, b)
  fireEvent.pointerUp(c, b)
  fireEvent.lostPointerCapture(c, b)
  fireEvent.keyDown(c, { key: "ArrowLeft" })
  fireEvent.lostPointerCapture(c, a)
  expect(button(m.undo)).toHaveProperty("disabled", true)
  expect(c.setPointerCapture).toHaveBeenCalledTimes(1)
  fireEvent.pointerDown(c, a)
  fireEvent.pointerMove(c, { ...a, clientX: 100 })
  fireEvent.pointerUp(c, { ...a, clientX: 100 })
  expect(ctx.lineTo).toHaveBeenCalledWith(200, 40)
  click(m.eraser)
  fireEvent.pointerDown(c, a)
  fireEvent.pointerUp(c, a)
  expect(ctx.arc).toHaveBeenCalledWith(100, 40, 15, 0, Math.PI * 2)
  click(m.red)
  expect(button(m.pen).getAttribute("aria-pressed")).toBe("true")
  click(m.clear)
  click(m.undo)
  click(m.redo)
  expect(button(m.download)).toHaveProperty("disabled", true)
})
it("draws keyboard shapes, branches history, retries a failed PNG", async () => {
  const c = setup()
  const key = (key: string, opts = {}) => fireEvent.keyDown(c, { key, ...opts })
  click(m.rectangle)
  click(m.blue)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "thick" } })
  key("Enter")
  key("Enter", { repeat: true })
  key("ArrowRight", { shiftKey: true })
  key("ArrowDown")
  key("Enter")
  expect(ctx.rect).toHaveBeenCalledWith(800, 500, 50, 5)
  key("z", { ctrlKey: true })
  key("z", { ctrlKey: true, shiftKey: true })
  key("Tab")
  key("ArrowLeft")
  click(m.ellipse)
  key("Enter")
  key("ArrowLeft")
  key("ArrowUp")
  key("Escape")
  expect(ctx.ellipse).toHaveBeenCalled()
  click(m.arrow)
  key("Enter")
  key("ArrowLeft")
  key("Enter")
  fireEvent.blur(c)
  const blob = new Blob(["ok"])
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((cb) => cb(null))
    .mockImplementation((cb) => cb(blob))
  click(m.download)
  await screen.findByRole("alert")
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "whiteboard.png")
  )
})
it("ignores erasing an empty board and restores the drawing on dialog close", () => {
  const c = setup()
  click(m.eraser)
  fireEvent.keyDown(c, { key: "Enter" })
  fireEvent.keyDown(c, { key: "Enter" })
  expect(button(m.undo)).toHaveProperty("disabled", true)
  click(m.pen)
  const dialog = document.querySelector("dialog")!
  dialog.showModal = () => dialog.setAttribute("open", "")
  dialog.close = () => {
    dialog.removeAttribute("open")
    fireEvent(dialog, new Event("close"))
  }
  click(m.expand)
  expect(dialog.open).toBe(true)
  const large = dialog.querySelector("canvas")!
  fireEvent.keyDown(large, { key: "Enter" })
  fireEvent.keyDown(large, { key: "Enter" })
  fireEvent.click(dialog.querySelector('[aria-label="Exit full screen"]')!)
  expect(dialog.open).toBe(false)
  expect(button(m.undo)).toHaveProperty("disabled", false)
})

it("cancels a drag on Escape and keeps keyboard drawing on focus change", () => {
  const c = setup()
  const p = { pointerId: 4, button: 0, clientX: 20, clientY: 20 }
  fireEvent.pointerDown(c, p)
  fireEvent.pointerMove(c, { ...p, clientY: 50 })
  fireEvent.keyDown(c, { key: "Escape" })
  fireEvent.pointerUp(c, p)
  expect(button(m.undo)).toHaveProperty("disabled", true)
  fireEvent.pointerDown(c, p)
  fireEvent.blur(c)
  expect(button(m.undo)).toHaveProperty("disabled", true)
  fireEvent.keyDown(c, { key: "Enter" })
  fireEvent.keyDown(c, { key: "ArrowRight" })
  fireEvent.blur(c)
  expect(button(m.download)).toHaveProperty("disabled", false)
})
